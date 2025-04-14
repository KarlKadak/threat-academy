import { BadgeSelectResult } from "@/db/schema";
import { FC } from "react";
import { Badge } from "./badge";
import { Award, Crown, Trophy, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";

type Props = {
  badge: BadgeSelectResult;
  className?: string;
};

const getBadgeIcon = (badgeType: string) => {
  switch (badgeType) {
    case "PROGRESS":
      return <Award />;
    case "SCORE":
      return <Trophy />;
    case "COLLECTOR":
      return <Star />;
    case "LEADERBOARD":
      return <Crown />;
    default:
      return <Award />;
  }
};

export const UserBadge: FC<Props> = ({ badge, className }) => {
  const t = useTranslations("account");

  return (
    <div>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger className={`flex flex-col gap-1 ${className}`}>
            <Badge className="text-sm py-1 px-2">
              {getBadgeIcon(badge.badgeType)}
              {t(`badge-types.${badge.badgeType}.title`)}
              {badge.game && (
                <span className="font-normal opacity-80">
                  ({t(`games.${badge.game}`)})
                </span>
              )}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {new Date(badge.awardedAt).toLocaleDateString()}
            </span>
          </TooltipTrigger>
          <TooltipContent>
            <div className="text-sm">
              <strong>{t(`badge-types.${badge.badgeType}.description`)}</strong>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};
