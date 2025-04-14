import { Game } from "@/components/game/Game";
import { FC } from "react";
import { getGameStateCmd } from "@/cmd/gameState";
import { getGameAssetsFromRouteSlug } from "@/gameAssets/getGameAssets";

type Props = {
  params: Promise<{
    game: string;
  }>;
};

const GamePage: FC<Props> = async ({ params }) => {
  // Extract the game name from the params
  const { game } = await params;

  const gameAssets = getGameAssetsFromRouteSlug(game);

  // Fetch the game state from the database
  const savedGameState = await getGameStateCmd(gameAssets.game);
  let gameState:
    | typeof gameAssets.engine.prototype.initialGameState
    | undefined = undefined;

  // Try to parse the game state from the database if it exists and has not reached the max progress
  if (savedGameState.gameState) {
    try {
      gameState =
        savedGameState.gameState as typeof gameAssets.engine.prototype.initialGameState;
    } catch (error) {
      console.error("Error parsing game state:", error);
    }
  }

  return (
    <div className="p-8 flex flex-col items-center">
      <Game
        game={gameAssets.game}
        intro={{
          slides: gameAssets.introSlides,
          showSlidesInitially: savedGameState
            ? savedGameState.currentProgress < gameAssets.introSlides.length
            : true,
          initialSlideIndex: gameState
            ? Math.min(
                gameAssets.introSlides.length - 1,
                savedGameState?.currentProgress || 0
              )
            : 0,
        }}
        gameEngine={<gameAssets.engine initialGameState={gameState} />}
      />
    </div>
  );
};

export default GamePage;
