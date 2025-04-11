import { JSX } from "react";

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
