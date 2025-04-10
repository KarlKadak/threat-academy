import { eq } from "drizzle-orm";
import { getDb } from "./db";
import {
  GameStateSelectResult,
  UserInsertFields,
  UserSelectResult,
  usersTable,
} from "./schema";

export const saveUserDb = async (
  user: UserInsertFields
): Promise<UserSelectResult> => {
  const result = await getDb()
    .insert(usersTable)
    .values(user)
    .onConflictDoUpdate({
      target: [usersTable.id],
      set: { username: user.username },
    })
    .returning();
  return result[0];
};

export const getUserDb = async (
  id: string
): Promise<UserSelectResult | undefined> =>
  getDb().query.usersTable.findFirst({
    where: eq(usersTable.id, id),
  });

export type UserWithGameStatesSelectResult = UserSelectResult & {
  gameStates: GameStateSelectResult[];
};

export const getUserWithGameStatesDb = async (
  id: string
): Promise<UserWithGameStatesSelectResult | undefined> =>
  getDb().query.usersTable.findFirst({
    where: eq(usersTable.id, id),
    with: {
      gameStates: true,
    },
  });

export const checkUsernameAvailability = async (
  username: string
): Promise<boolean> => {
  const user = await getDb().query.usersTable.findFirst({
    where: eq(usersTable.username, username),
  });
  return !user;
};
