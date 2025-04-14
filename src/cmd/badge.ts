import { addBadgeDb, getBadgesDb } from "@/db/badge";
import { BadgeType, Game } from "@/db/schema";
import { getUTCDate } from "@/lib/date";
import { currentUser } from "@clerk/nextjs/server";

export const getBadgesCmd = async () => {
  const clerkUser = await currentUser();
  if (!clerkUser) {
    throw new Error("User not found");
  }
  return await getBadgesDb(clerkUser.id);
};

export const addBadgeCmd = async (badgeType: BadgeType, game?: Game) => {
  const clerkUser = await currentUser();
  if (!clerkUser) {
    throw new Error("User not found");
  }
  return await addBadgeDb(clerkUser.id, badgeType, getUTCDate(), game);
};
