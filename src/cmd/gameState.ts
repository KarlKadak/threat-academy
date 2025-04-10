import {
  getGameStateDb,
  updateGameStateDb,
  updateHighScoreDb,
  updateProgressDb,
} from "@/db/gameState";
import {
  Game,
  GameStateInsertFields,
  GameStateSelectResult,
} from "@/db/schema";
import { currentUser } from "@clerk/nextjs/server";

export const getGameStateCmd = async (
  game: Game
): Promise<GameStateSelectResult> => {
  const user = await currentUser();
  if (!user) {
    throw new Error("User not found");
  }
  return (
    (await getGameStateDb(user.id, game)) ?? {
      userId: user.id,
      game,
      highScore: 0,
      currentProgress: 0,
      gameState: null,
    }
  );
};

export const handleProgressChangeCmd = async (
  game: Game,
  progress: number,
  introSlidesCount?: number
): Promise<void> => {
  const savedProgress = await getGameStateCmd(game);
  if (introSlidesCount && savedProgress.currentProgress >= introSlidesCount) {
    return;
  }
  await updateProgressDb(savedProgress.userId, game, progress);
};

export const updateGameStateCmd = async (
  game: Game,
  gameState: GameStateInsertFields["gameState"],
  progress: number,
  score?: number
): Promise<void> => {
  const user = await currentUser();
  if (!user) {
    throw new Error("User not found");
  }
  const highScore = (
    await updateGameStateDb(user.id, game, gameState, progress)
  ).highScore;
  if (score && (!highScore || highScore < score)) {
    await updateHighScoreDb(user.id, game, score);
  }
};
