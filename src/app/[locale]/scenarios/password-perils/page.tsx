import { Game } from "@/components/games/Game";
import { FC } from "react";
import { introSlides } from "./gameContent";

const PasswordGamePage: FC = () => {
  return (
    <div className="p-8 flex flex-col items-center">
      <Game introSlides={introSlides} />
    </div>
  );
};

export default PasswordGamePage;
