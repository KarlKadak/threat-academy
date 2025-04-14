import { Game } from "@/db/schema";
import { FC, JSX } from "react";

export type IntroSlideData = {
  translationNamespace: string;
  titleKey: string;
  descriptionKey: string;
  bulletPointKeys?: string[];
  imageHref?: string;
};

export type IntroSlideContent = JSX.Element;

export type IntroSlide = IntroSlideData | IntroSlideContent;

export type UpdateGameStateActionResponse = {
  achievedHighScore?: boolean;
  achievedBadge?: boolean;
};

export type GameEnginePropsBase<T> = {
  initialGameState?: T;
};

export type GameAssets = {
  game: Game;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  engine: FC<GameEnginePropsBase<any>>;
  introSlides: IntroSlide[];
  gameProgressMax: number;
  scoreMax: number;
  customProgressBadgeThreshold?: number;
};
