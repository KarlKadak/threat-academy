import { Game } from "@/components/game/Game";
import { FC } from "react";
import { passwordPerilsIntroSlides } from "./passwordPerilsIntroSlides";
import { PasswordPerilsGameEngine } from "./PasswordPerilsGameEngine";

const PasswordGamePage: FC = () => {
  return (
    <div className="p-8 flex flex-col items-center">
      <Game
        introSlides={passwordPerilsIntroSlides}
        gameEngine={<PasswordPerilsGameEngine />}
      />
    </div>
  );
};

export default PasswordGamePage;
