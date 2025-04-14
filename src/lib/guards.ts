import { IntroSlideContent, IntroSlideData } from "@/types/game";
import React from "react";

export const isIntroSlideData = (slide: unknown): slide is IntroSlideData => {
  return (
    typeof slide === "object" &&
    slide !== null &&
    "translationNamespace" in slide &&
    typeof (slide as { translationNamespace: unknown }).translationNamespace ===
      "string" &&
    "titleKey" in slide &&
    typeof (slide as { titleKey: unknown }).titleKey === "string" &&
    "descriptionKey" in slide &&
    typeof (slide as { descriptionKey: unknown }).descriptionKey === "string" &&
    ((slide as { bulletPointKeys?: unknown }).bulletPointKeys === undefined ||
      Array.isArray(
        (slide as { bulletPointKeys?: unknown }).bulletPointKeys
      )) &&
    ((slide as { imageHref?: unknown }).imageHref === undefined ||
      typeof (slide as { imageHref?: unknown }).imageHref === "string")
  );
};

export const isIntroSlideContent = (
  slide: unknown
): slide is IntroSlideContent => {
  return (
    slide !== null && typeof slide === "object" && React.isValidElement(slide)
  );
};
