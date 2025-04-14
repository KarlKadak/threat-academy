import { getBadgesDb } from "@/db/badge";
import {
  getGameStateDb,
  updateGameStateDb,
  updateHighScoreDb,
  updateProgressDb,
} from "@/db/gameState";
import {
  BadgeSelectResult,
  BadgeType,
  Game,
  GameStateInsertFields,
  GameStateSelectResult,
} from "@/db/schema";
import { UpdateGameStateActionResponse } from "@/types/game";
import { currentUser } from "@clerk/nextjs/server";
import { addBadgeCmd } from "./badge";
import { getGameAssets } from "@/gameAssets/getGameAssets";
import { validateGameStateUpdate } from "./validation";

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
  progress: number
): Promise<void> => {
  validateGameStateUpdate(game, progress);
  const { introSlides } = getGameAssets(game);
  const savedProgress = await getGameStateCmd(game);
  if (
    introSlides.length !== 0 &&
    savedProgress.currentProgress >= introSlides.length
  ) {
    return;
  }
  await updateProgressDb(savedProgress.userId, game, progress);
};

export const updateGameStateCmd = async (
  game: Game,
  gameState: GameStateInsertFields["gameState"],
  progress: number,
  score?: number
): Promise<UpdateGameStateActionResponse> => {
  const user = await currentUser();
  if (!user) {
    throw new Error("User not found");
  }
  validateGameStateUpdate(game, progress, score);
  const results: UpdateGameStateActionResponse = {};
  const highScore = (
    await updateGameStateDb(user.id, game, gameState, progress)
  ).highScore;
  if (score && (!highScore || highScore < score)) {
    await updateHighScoreDb(user.id, game, score);
    results.achievedHighScore = true;
  }
  results.achievedBadge = await checkNewBadge(user.id, game, progress, score);
  return results;
};

const checkNewBadge = async (
  userId: string,
  game: Game,
  progress: number,
  score?: number
): Promise<boolean> => {
  const existingBadges = await getBadgesDb(userId);
  let badgeAwarded = false;
  const gameAssets = getGameAssets(game);
  if (
    progress >=
    (gameAssets.customProgressBadgeThreshold ??
      gameAssets.gameProgressMax + gameAssets.introSlides.length - 1)
  ) {
    if (!checkIfBadgeInArray(existingBadges, "PROGRESS", game)) {
      badgeAwarded = true;
      await addBadgeCmd("PROGRESS", game);
    }
  }
  if (score && score >= gameAssets.scoreMax) {
    if (!checkIfBadgeInArray(existingBadges, "SCORE", game)) {
      badgeAwarded = true;
      await addBadgeCmd("SCORE", game);
    }
  }
  return badgeAwarded;
};

const checkIfBadgeInArray = (
  existingBadges: BadgeSelectResult[],
  badgeType: BadgeType,
  game?: Game
) => {
  return existingBadges.some(
    (badge) => badge.game === game && badge.badgeType === badgeType
  );
};
