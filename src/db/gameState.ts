import { and, eq } from "drizzle-orm";
import { getDb } from "./db";
import {
  Game,
  GameStateInsertFields,
  GameStateSelectResult,
  gameStatesTable,
} from "./schema";

export const getGameStateDb = async (
  userId: string,
  game: Game
): Promise<GameStateSelectResult | undefined> =>
  getDb().query.gameStatesTable.findFirst({
    where: and(
      eq(gameStatesTable.userId, userId),
      eq(gameStatesTable.game, game)
    ),
  });

export const updateProgressDb = async (
  userId: string,
  game: Game,
  progress: number
): Promise<void> => {
  await getDb()
    .insert(gameStatesTable)
    .values({ userId, game, currentProgress: progress })
    .onConflictDoUpdate({
      target: [gameStatesTable.userId, gameStatesTable.game],
      set: { currentProgress: progress },
    });
};

export const updateGameStateDb = async (
  userId: string,
  game: Game,
  gameState: GameStateInsertFields["gameState"],
  progress: number
): Promise<GameStateSelectResult> =>
  getDb()
    .insert(gameStatesTable)
    .values({ userId, game, gameState, currentProgress: progress })
    .onConflictDoUpdate({
      target: [gameStatesTable.userId, gameStatesTable.game],
      set: { gameState, currentProgress: progress },
    })
    .returning()
    .then((results) => results[0]);

export const updateHighScoreDb = async (
  userId: string,
  game: Game,
  highScore: number
): Promise<void> => {
  await getDb()
    .update(gameStatesTable)
    .set({ highScore })
    .where(
      and(eq(gameStatesTable.userId, userId), eq(gameStatesTable.game, game))
    );
};
