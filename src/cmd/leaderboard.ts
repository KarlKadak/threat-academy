// filepath: /workspace/src/cmd/leaderboard.ts
import { getLeaderboardByGameDb, getUserRankByGameDb } from "@/db/leaderboard";
import { Game } from "@/db/schema";
import { currentUser } from "@clerk/nextjs/server";

/**
 * Get top players by high score for a specific game
 */
export const getTopPlayersByGameCmd = async (game: Game, limit: number = 3) => {
  return await getLeaderboardByGameDb(game, limit);
};

/**
 * Get the current user's rank in a specific game
 */
export const getCurrentUserRankByGameCmd = async (game: Game) => {
  const user = await currentUser();
  if (!user) {
    return null;
  }
  return await getUserRankByGameDb(user.id, game);
};
