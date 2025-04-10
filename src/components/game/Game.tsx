"use client";

import React, { FC, JSX, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "../ui/carousel";
import { Card, CardContent } from "../ui/card";
import { buildIntroSlideDiv } from "@/lib/game";
import { IntroSlide } from "@/types/game";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";
import { Game as GameEnum } from "@/db/schema";
import { handleProgressChangeAction } from "@/actions/dataActions";

type GameProps = {
  game: GameEnum;
  gameEngine: JSX.Element;
  intro?: {
    slides: IntroSlide[];
    showSlidesInitially: boolean;
    initialSlideIndex: number;
  };
};

export const Game: FC<GameProps> = ({ game, gameEngine, intro }) => {
  const t = useTranslations("game-common");
  const tGame = useTranslations(game);

  const [showIntroSlides, setShowIntroSlides] = useState(
    intro?.showSlidesInitially ?? false
  );
  const [currentSlide, setCurrentSlide] = useState(
    intro?.initialSlideIndex ?? 0
  );
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  const toggleIntroSlides = () => {
    setShowIntroSlides((prev) => !prev);
    // Dirty fix to scroll to the current slide when toggling
    // the intro slides. This is needed because the carousel
    // does not automatically scroll to the current slide when
    // the carousel is re-rendered.
    if (carouselApi) {
      setTimeout(() => {
        carouselApi.scrollTo(currentSlide);
      }, 0);
    }
  };

  const onCarouselCreated = (api: CarouselApi) => {
    setCarouselApi(api);
    api?.on("select", () => {
      setCurrentSlide(api.selectedScrollSnap());
    });
  };

  const goToSlide = async (index: number) => {
    if (!intro) return;
    carouselApi?.scrollTo(index);
    await handleProgressChangeAction(game, index, intro.slides.length);
  };

  return (
    <>
      {intro && (
        <div
          className={`flex flex-col items-center gap-4 ${
            showIntroSlides ? undefined : "hidden"
          }`}
        >
          <Carousel
            className="w-full max-w-sm md:max-w-lg h-fit"
            setApi={onCarouselCreated}
            currentIndex={currentSlide}
          >
            <CarouselContent>
              {intro.slides.map((_, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card>
                      <CardContent className="flex aspect-square items-center justify-center p-6">
                        {buildIntroSlideDiv(
                          intro.slides[index],
                          tGame,
                          index === intro.slides.length - 1
                            ? {
                                continueButtonText: t("continue"),
                                toggleIntroSlides,
                              }
                            : undefined
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
          <div className="flex gap-2">
            {intro.slides.map((_, index) => (
              <Button
                key={index}
                variant={currentSlide === index ? "default" : "outline"}
                size="sm"
                className="w-8 h-8 p-0"
                onClick={() => goToSlide(index)}
              >
                {index + 1}
              </Button>
            ))}
          </div>
        </div>
      )}
      {intro && (
        <ToggleIntroSlidesButton
          displayedText={showIntroSlides ? t("close-intro") : t("open-intro")}
          onClick={toggleIntroSlides}
        />
      )}
      <div
        className={`flex flex-col items-center gap-4 ${
          intro && showIntroSlides ? "hidden" : undefined
        }`}
      >
        {gameEngine}
      </div>
    </>
  );
};

type ToggleIntroSlidesButtonProps = {
  displayedText: string;
  onClick: () => void;
};

const ToggleIntroSlidesButton: FC<ToggleIntroSlidesButtonProps> = ({
  displayedText,
  onClick,
}) => {
  return (
    <div className="flex justify-center my-4">
      <Button onClick={onClick} className="margin-auto">
        {displayedText}
      </Button>
    </div>
  );
};
