"use client";

import { Game } from "@/db/schema";
import { FC } from "react";
import { Card } from "./card";
import { useTranslations } from "next-intl";
import { Progress } from "./progress";
import { Link } from "@/i18n/navigation";

type Props = {
  game: Game;
  score?: number | null;
  progress?: number;
};

export const GameScoreCard: FC<Props> = ({ game, score, progress }) => {
  const t = useTranslations("account");

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-2">
          <Link
            href={`/scenarios/${game.toLowerCase().replace("_", "-")}`}
            className="hover:underline font-bold"
          >
            {t(`games.${game}`)}
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{t("score")}:</span>
          <span className="text-sm">
            {score !== undefined && score !== null ? score : t("no-score")}
          </span>
        </div>

        {progress !== undefined && (
          <div className="mt-2">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-medium">{t("progress")}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </div>
    </Card>
  );
};
