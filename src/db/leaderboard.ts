// filepath: /workspace/src/db/leaderboard.ts
import { and, desc, eq, isNotNull } from "drizzle-orm";
import { getDb } from "./db";
import { Game, gameStatesTable, usersTable } from "./schema";

export type LeaderboardEntry = {
  userId: string;
  username: string;
  highScore: number;
  rank: number;
};

export const getLeaderboardByGameDb = async (
  game: Game,
  limit?: number
): Promise<LeaderboardEntry[]> => {
  const db = getDb();
  // Get users with high scores for the specified game
  const results = await db
    .select({
      userId: gameStatesTable.userId,
      username: usersTable.username,
      highScore: gameStatesTable.highScore,
    })
    .from(gameStatesTable)
    .innerJoin(usersTable, eq(gameStatesTable.userId, usersTable.id))
    .where(
      and(eq(gameStatesTable.game, game), isNotNull(gameStatesTable.highScore))
    )
    .orderBy(desc(gameStatesTable.highScore))
    .limit(limit || 100);

  // Calculate ranks (handling ties)
  let currentRank = 1;
  let currentScore = Infinity;
  let currentIncrement = 0;

  return results.map((entry) => {
    if (entry.highScore !== currentScore) {
      currentRank += currentIncrement;
      currentScore = entry.highScore ?? 0;
      currentIncrement = 1;
    } else {
      currentIncrement++;
    }
    return {
      ...entry,
      highScore: entry.highScore ?? 0,
      rank: currentRank,
    };
  });
};

export const getUserRankByGameDb = async (
  userId: string,
  game: Game
): Promise<LeaderboardEntry | null> => {
  const leaderboard = await getLeaderboardByGameDb(game);
  const userEntry = leaderboard.find((entry) => entry.userId === userId);
  return userEntry || null;
};
