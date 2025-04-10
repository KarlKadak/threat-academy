"use server";

import { handleProgressChangeCmd, updateGameStateCmd } from "@/cmd/gameState";
import { Game } from "@/db/schema";
import { currentUser } from "@clerk/nextjs/server";

export const handleProgressChangeAction = async (
  game: Game,
  progress: number,
  introSlidesCount?: number
): Promise<void> => {
  const user = await currentUser();
  if (!user) {
    throw new Error("User not found");
  }
  await handleProgressChangeCmd(game, progress, introSlidesCount);
};

export const updateGameStateAction = async (
  game: Game,
  gameState: unknown,
  progress: number,
  score?: number
): Promise<void> => {
  const user = await currentUser();
  if (!user) {
    throw new Error("User not found");
  }
  await updateGameStateCmd(game, gameState, progress, score);
};
