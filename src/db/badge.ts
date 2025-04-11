import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { BadgeType, BadgeSelectResult, badgesTable, Game } from "./schema";

export const getBadgesDb = async (
  userId: string
): Promise<BadgeSelectResult[]> =>
  getDb().query.badgesTable.findMany({
    where: eq(badgesTable.userId, userId),
  });

export const addBadgeDb = async (
  userId: string,
  badgeType: BadgeType,
  awardedAt: Date,
  game?: Game
): Promise<void> => {
  await getDb().insert(badgesTable).values({
    userId,
    game,
    badgeType,
    awardedAt,
  });
};
