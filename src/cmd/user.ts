import {
  checkUsernameAvailability,
  getUserWithGameStatesDb,
  saveUserDb,
  UserWithGameStatesSelectResult,
} from "@/db/user";
import { isUniqueConstraintError } from "@/db/db";
import { currentUser } from "@clerk/nextjs/server";
import {
  uniqueNamesGenerator,
  adjectives,
  colors,
  animals,
} from "unique-names-generator";

export const generateUsername = (): string =>
  uniqueNamesGenerator({
    dictionaries: [adjectives, colors, animals],
    separator: "-",
  });

const saveNewUserAndReportConstraint = async (
  clerkId: string,
  generatedUsername: string
): Promise<boolean> => {
  try {
    await saveUserDb({
      id: clerkId,
      username: generatedUsername,
    });
    return true;
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      return false;
    }
    throw error;
  }
};

const saveNewUser = async (
  clerkId: string
): Promise<{ id: string; username: string }> => {
  let generatedUsername: string;
  do {
    generatedUsername = generateUsername();
  } while (
    !(
      (await checkUsernameAvailability(generatedUsername)) &&
      !!(await saveNewUserAndReportConstraint(clerkId, generatedUsername))
    )
  );
  return {
    id: clerkId,
    username: generatedUsername,
  };
};

export const getUserWithGameStatesCmd =
  async (): Promise<UserWithGameStatesSelectResult> => {
    const clerkUser = await currentUser();
    if (!clerkUser) {
      throw new Error("Clerk user not found");
    }
    const dbUserWithGameStates = await getUserWithGameStatesDb(clerkUser.id);
    if (!dbUserWithGameStates) {
      return { ...(await saveNewUser(clerkUser.id)), gameStates: [] };
    }
    return dbUserWithGameStates;
  };
