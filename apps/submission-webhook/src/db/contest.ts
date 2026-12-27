import db from "./index";

export const getActiveContest = async () => {
  const now = new Date();
  return await db.contest.findFirst({
    where: {
      hidden: false,
      startTime: {
        lte: now,
      },
      endTime: {
        gt: now,
      },
    },
  });
};