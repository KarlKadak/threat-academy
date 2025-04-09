import { IntroSlide } from "@/types/game";
import { useTranslations } from "next-intl";
import React from "react";
import { isIntroSlideContent, isIntroSlideData } from "./guards";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

export const buildIntroSlideDiv = (
  slide: IntroSlide,
  constinueButton?: {
    continueButtonText: string;
    toggleIntroSlides: () => void;
  }
) => {
  if (isIntroSlideContent(slide)) {
    return slide;
  } else if (isIntroSlideData(slide)) {
    const t = useTranslations(slide.translationNamespace);
    return (
      <div className="flex flex-col p-4 w-full text-lg">
        <div>
          <h2 className="text-xl font-bold">{t(slide.titleKey)}</h2>
          <Separator className="my-2 mb-10" />
        </div>
        <div>
          <p>{t(slide.descriptionKey)}</p>
          {slide.bulletPointKeys && (
            <ul className="list-disc pl-4 flex flex-col gap-2 mt-4">
              {slide.bulletPointKeys.map((key) => (
                <li key={key}>{t(key)}</li>
              ))}
            </ul>
          )}
          {constinueButton && (
            <div className="w-full flex justify-center mt-8">
              <Button onClick={constinueButton.toggleIntroSlides}>
                {constinueButton.continueButtonText}
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  } else {
    throw new Error("Invalid slide object");
  }
};
