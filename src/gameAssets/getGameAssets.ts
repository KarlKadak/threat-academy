import { Game } from "@/db/schema";
import { GameAssets } from "@/types/game";
import { PasswordPerilsGameEngine } from "./password/engine";
import {
  passwordPerilsGameProgressMax,
  passwordPerilsIntroSlides,
  passwordPerilsScoreMax,
} from "./password/constants";
import { MalwareMayhemGameEngine } from "./malware/engine";
import {
  malwareMayhemGameProgressMax,
  malwareMayhemIntroSlides,
  malwareMayhemScoreMax,
} from "./malware/constants";
import { PhishingFrenzyGameEngine } from "./phishing/engine";
import {
  phishingFrenzyGameProgressMax,
  phishingFrenzyIntroSlides,
  phishingFrenzyScoreMax,
} from "./phishing/constants";

export const getGameAssets = (game: Game): GameAssets => {
  switch (game) {
    case "PASSWORD_PERILS":
      return {
        game,
        engine: PasswordPerilsGameEngine,
        introSlides: passwordPerilsIntroSlides,
        gameProgressMax: passwordPerilsGameProgressMax,
        scoreMax: passwordPerilsScoreMax,
      };
    case "MALWARE_MAYHEM":
      return {
        game,
        engine: MalwareMayhemGameEngine,
        introSlides: malwareMayhemIntroSlides,
        gameProgressMax: malwareMayhemGameProgressMax,
        scoreMax: malwareMayhemScoreMax,
        customProgressBadgeThreshold:
          malwareMayhemGameProgressMax + malwareMayhemIntroSlides.length,
      };
    case "PHISHING_FRENZY":
      return {
        game,
        engine: PhishingFrenzyGameEngine,
        introSlides: phishingFrenzyIntroSlides,
        gameProgressMax: phishingFrenzyGameProgressMax,
        scoreMax: phishingFrenzyScoreMax,
      };
    default:
      throw new Error(`Game ${game} not found`);
  }
};

export const getGameAssetsFromRouteSlug = (routeSlug: string) => {
  switch (routeSlug) {
    case "password-perils":
      return getGameAssets("PASSWORD_PERILS");
    case "malware-mayhem":
      return getGameAssets("MALWARE_MAYHEM");
    case "phishing-frenzy":
      return getGameAssets("PHISHING_FRENZY");
    default:
      throw new Error(`Game ${routeSlug} not found`);
  }
};
