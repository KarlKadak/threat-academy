import { IntroSlideContent, IntroSlideData } from "@/types/game";
import React from "react";

export const isIntroSlideData = (slide: any): slide is IntroSlideData => {
  return (
    typeof slide === "object" &&
    slide !== null &&
    typeof slide.translationNamespace === "string" &&
    typeof slide.titleKey === "string" &&
    typeof slide.descriptionKey === "string" &&
    (slide.bulletPointKeys === undefined ||
      Array.isArray(slide.bulletPointKeys)) &&
    (slide.imageHref === undefined || typeof slide.imageHref === "string")
  );
};

export const isIntroSlideContent = (slide: any): slide is IntroSlideContent => {
  return (
    slide !== null && typeof slide === "object" && React.isValidElement(slide)
  );
};
