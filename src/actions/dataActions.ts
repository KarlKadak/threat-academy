"use server";

import { handleProgressChangeCmd, updateGameStateCmd } from "@/cmd/gameState";
import { Game } from "@/db/schema";
import { UpdateGameStateActionResponse } from "@/types/game";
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
): Promise<UpdateGameStateActionResponse> => {
  const user = await currentUser();
  if (!user) {
    throw new Error("User not found");
  }
  return await updateGameStateCmd(game, gameState, progress, score);
};
