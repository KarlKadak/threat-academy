import { Game } from "@/components/game/Game";
import { FC } from "react";
import {
  PasswordPerilsGameEngine,
  PasswordPerilsGameState,
} from "@/gameContent/passwordPerils/PasswordPerilsGameEngine";
import { getGameStateCmd } from "@/cmd/gameState";
import { passwordPerilsIntroSlides } from "@/gameContent/passwordPerils/passwordPerilsConstants";

const PasswordGamePage: FC = async () => {
  // Fetch the game state from the database
  const savedGameState = await getGameStateCmd("PASSWORD_PERILS");
  let gameState: PasswordPerilsGameState | undefined = undefined;

  // Try to parse the game state from the database if it exists and has not reached the max progress
  if (savedGameState.gameState) {
    try {
      gameState = savedGameState.gameState as PasswordPerilsGameState;
    } catch (error) {
      console.error("Error parsing game state:", error);
    }
  }

  return (
    <div className="p-8 flex flex-col items-center">
      <Game
        game="PASSWORD_PERILS"
        intro={{
          slides: passwordPerilsIntroSlides,
          showSlidesInitially: savedGameState
            ? savedGameState.currentProgress < passwordPerilsIntroSlides.length
            : true,
          initialSlideIndex: gameState
            ? Math.max(
                gameState.currentStage,
                passwordPerilsIntroSlides.length
              ) - 1
            : 0,
        }}
        gameEngine={<PasswordPerilsGameEngine initialGameState={gameState} />}
      />
    </div>
  );
};

export default PasswordGamePage;
