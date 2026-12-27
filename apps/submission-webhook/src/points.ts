const POINT_MAPPING: Record<string, number> = {
  EASY: 250,
  MEDIUM: 500,
  HARD: 1000,
};

export const getPoints = async(
  contestId: string,
  userId: string,
  problemId: string,
  difficulty: string,
  startTime: Date,
  endTime: Date,
): Promise<number> => {
  const now = new Date();
  const timeDiff = Math.abs(endTime.getTime() - startTime.getTime());
  const points = POINT_MAPPING[difficulty] ?? POINT_MAPPING.EASY;

  if (timeDiff === 0) {
    return points;
  }

  const remainingRatio = Math.max(
    0,
    Math.min(1, (endTime.getTime() - now.getTime()) / timeDiff),
  );
  const totalPoints = (remainingRatio * points) / 2 + points / 2;

  return Math.round(totalPoints);
};
