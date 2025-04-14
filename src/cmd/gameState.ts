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
import {
  passwordPerilsGameProgressMax,
  passwordPerilsIntroSlides,
} from "@/gameContent/passwordPerils/passwordPerilsConstants";
import { UpdateGameStateActionResponse } from "@/types/game";
import { currentUser } from "@clerk/nextjs/server";
import { addBadgeCmd } from "./badge";
import {
  phishingFrenzyGameProgressMax,
  phishingFrenzyIntroSlides,
} from "@/gameContent/phishingFrenzy/phishingFrenzyConstants";
import {
  malwareMayhemGameProgressMax,
  malwareMayhemIntroSlides,
} from "@/gameContent/malwareMayhem/malwareMayhemConstants";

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
): Promise<UpdateGameStateActionResponse> => {
  const user = await currentUser();
  if (!user) {
    throw new Error("User not found");
  }
  const results: UpdateGameStateActionResponse = {};
  const highScore = (
    await updateGameStateDb(user.id, game, gameState, progress)
  ).highScore;
  if (score && (!highScore || highScore < score)) {
    await updateHighScoreDb(user.id, game, score);
    results.achievedHighScore = true;
  }
  results.achievedBadge = await checkNewBadge(
    user.id,
    game,
    gameState,
    progress,
    score
  );
  return results;
};

const checkNewBadge = async (
  userId: string,
  game: Game,
  gameState: GameStateInsertFields["gameState"],
  progress: number,
  score?: number
): Promise<boolean> => {
  const existingBadges = await getBadgesDb(userId);
  let badgeAwarded = false;
  if (game === "PASSWORD_PERILS") {
    if (
      progress >=
      passwordPerilsGameProgressMax + passwordPerilsIntroSlides.length - 1
    ) {
      if (!checkIfBadgeInArray(existingBadges, "PROGRESS", game)) {
        badgeAwarded = true;
        await addBadgeCmd("PROGRESS", game);
      }
    }
    if (score && score >= 240) {
      if (!checkIfBadgeInArray(existingBadges, "SCORE", game)) {
        badgeAwarded = true;
        await addBadgeCmd("SCORE", game);
      }
    }
  }
  if (game === "PHISHING_FRENZY") {
    if (
      progress >=
      phishingFrenzyGameProgressMax + phishingFrenzyIntroSlides.length - 1
    ) {
      if (!checkIfBadgeInArray(existingBadges, "PROGRESS", game)) {
        badgeAwarded = true;
        await addBadgeCmd("PROGRESS", game);
      }
    }
    if (score && score >= 150) {
      if (!checkIfBadgeInArray(existingBadges, "SCORE", game)) {
        badgeAwarded = true;
        await addBadgeCmd("SCORE", game);
      }
    }
  }
  if (game === "MALWARE_MAYHEM") {
    if (
      progress >=
      malwareMayhemGameProgressMax + malwareMayhemIntroSlides.length
    ) {
      if (!checkIfBadgeInArray(existingBadges, "PROGRESS", game)) {
        badgeAwarded = true;
        await addBadgeCmd("PROGRESS", game);
      }
    }
    if (score && score >= 190) {
      if (!checkIfBadgeInArray(existingBadges, "SCORE", game)) {
        badgeAwarded = true;
        await addBadgeCmd("SCORE", game);
      }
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
