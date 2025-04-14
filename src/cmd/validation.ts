import { Game } from "@/db/schema";
import { getGameAssets } from "@/gameAssets/getGameAssets";

export const validateGameStateUpdate = (
  game: Game,
  progress?: number,
  score?: number
) => {
  const gameAssets = getGameAssets(game);
  if (!gameAssets) {
    throw new Error("Game assets not found");
  }
  if (
    progress &&
    (gameAssets.customProgressBadgeThreshold ??
      gameAssets.gameProgressMax + gameAssets.introSlides.length - 1) < progress
  ) {
    throw new Error("Progress is higher than max progress");
  }
  if (score && gameAssets.scoreMax < score) {
    throw new Error("Score is higher than max score");
  }
};
