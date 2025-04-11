import { Game } from "@/components/game/Game";
import { FC } from "react";
import {
  PhishingFrenzyGameEngine,
  PhishingFrenzyGameState,
} from "@/gameContent/phishingFrenzy/PhishingFrenzyGameEngine";
import { getGameStateCmd } from "@/cmd/gameState";
import { phishingFrenzyIntroSlides } from "@/gameContent/phishingFrenzy/phishingFrenzyConstants";

const PhishingFrenzyPage: FC = async () => {
  // Fetch the game state from the database
  const savedGameState = await getGameStateCmd("PHISHING_FRENZY");
  let gameState: PhishingFrenzyGameState | undefined = undefined;

  // Try to parse the game state from the database if it exists and has not reached the max progress
  if (savedGameState.gameState) {
    try {
      gameState = savedGameState.gameState as PhishingFrenzyGameState;
    } catch (error) {
      console.error("Error parsing game state:", error);
    }
  }

  return (
    <div className="p-8 flex flex-col items-center">
      <Game
        game="PHISHING_FRENZY"
        intro={{
          slides: phishingFrenzyIntroSlides,
          showSlidesInitially: savedGameState
            ? savedGameState.currentProgress < phishingFrenzyIntroSlides.length
            : true,
          initialSlideIndex: gameState
            ? Math.min(
                phishingFrenzyIntroSlides.length - 1,
                savedGameState?.currentProgress || 0
              )
            : 0,
        }}
        gameEngine={<PhishingFrenzyGameEngine initialGameState={gameState} />}
      />
    </div>
  );
};

export default PhishingFrenzyPage;
