import { TestCaseResult } from "@prisma/client";

export const outputMapping: Record<string, TestCaseResult> = {
  Accepted: TestCaseResult.AC,
  "Wrong Answer": TestCaseResult.FAIL,
  "Time Limit Exceeded": TestCaseResult.TLE,
  "Memory Limit Exceeded": TestCaseResult.FAIL,
  "Runtime Error (NZEC)": TestCaseResult.FAIL,
  "Runtime Error (SIGSEGV)": TestCaseResult.FAIL,
  "Runtime Error (SIGXFSZ)": TestCaseResult.FAIL,
  "Runtime Error (SIGFPE)": TestCaseResult.FAIL,
  "Runtime Error (SIGABRT)": TestCaseResult.FAIL,
  "Runtime Error (Other)": TestCaseResult.FAIL,
  "Compilation Error": TestCaseResult.COMPILATION_ERROR,
  "Internal Error": TestCaseResult.FAIL,
  "Exec Format Error": TestCaseResult.COMPILATION_ERROR,
};
