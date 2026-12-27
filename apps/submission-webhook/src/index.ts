import express from "express";
import { TestCaseResult } from "@prisma/client";
import prismaClient from "./db";
import { SubmissionCallback } from "@repo/common/zod";
import { outputMapping } from "./outputMapping";
import { getPoints } from "./points";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.put("/submission-callback", async (req, res) => {
  const parsedBody = SubmissionCallback.safeParse(req.body);

  if (!parsedBody.success) {
    return res.status(403).json({
      message: "Invalid input",
    });
  }

  try {
    const mappedStatus =
      outputMapping[parsedBody.data.status.description] ?? TestCaseResult.FAIL;

    const testCase = await prismaClient.testCase.update({
      where: {
        judge0TrackingId: parsedBody.data.token,
      },
      data: {
        status: mappedStatus,
        time: Number(parsedBody.data.time),
        memory: parsedBody.data.memory,
      },
    });

    const allTestcaseData = await prismaClient.testCase.findMany({
      where: {
        submissionId: testCase.submissionId,
      },
    });

    const pendingTestcases = allTestcaseData.filter(
      (testcase) => testcase.status === "PENDING",
    );
    const failedTestcases = allTestcaseData.filter(
      (testcase) => testcase.status !== "AC",
    );

    if(pendingTestcases.length === 0){
      const accepted = failedTestcases.length === 0;
      const response = await prismaClient.submission.update({
        where: {
          id: testCase.submissionId,
        },
        data: {
          status: accepted ? "AC" : "REJECTED",
          time: Math.max(
            ...allTestcaseData.map((testcase) => Number(testcase.time || "0")),
          ),
          memory: Math.max(
            ...allTestcaseData.map((testcase) => testcase.memory || 0),
          ),
        },
        include: {
          problem: true,
          activeContest: true,
        },
      });

      if (accepted && response.activeContestId && response.activeContest) {
        const points = await getPoints(
          response.activeContestId,
          response.userId,
          response.problemId,
          response.problem.difficulty,
          response.activeContest.startTime,
          response.activeContest.endTime,
        );

        await prismaClient.contestSubmission.upsert({
          where: {
            userId_problemId_contestId: {
              contestId: response.activeContestId,
              userId: response.userId,
              problemId: response.problemId,
            },
          },
          create: {
            submissionId: response.id,
            userId: response.userId,
            problemId: response.problemId,
            contestId: response.activeContestId,
            points,
          },
          update: {
            submissionId: response.id,
            points,
          },
        });
      }
    }

    return res.send("Received");
  } catch (err: unknown) {
    const prismaErr = err as { code?: string };
    if (prismaErr?.code === "P2025") {
      return res.status(404).json({
        message: "Testcase not found",
      });
    }
    console.error("Failed to process submission callback:", err);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => {
  console.log(`Submission webhook listening on port ${port}`);
});
