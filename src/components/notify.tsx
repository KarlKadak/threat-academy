import { Game } from "@/db/schema";
import { useTranslations } from "next-intl";
import { ExternalToast, toast } from "sonner";
import { Award, ChartNoAxesColumnIncreasing, LucideProps } from "lucide-react";
import { useRouter } from "@/i18n/navigation";

const config: ExternalToast = {
  duration: 8000,
  style: {
    fontSize: "1rem",
  },
};

const iconStyle: LucideProps["style"] = {
  height: "4rem",
  width: "4rem",
  left: "-5rem",
  position: "absolute",
  color: "var(--primary)",
};

export const notify = (message: string): void => {
  toast(message, config);
};

export const notifyBadge = (
  game: Game,
  tNotifications: ReturnType<typeof useTranslations>,
  router: ReturnType<typeof useRouter>
): void => {
  toast(tNotifications("badge.title"), {
    ...config,
    description: tNotifications(`badge.description_${game}`, { game }),
    icon: <Award style={iconStyle} />,
    action: {
      label: tNotifications("badge.button"),
      onClick: () => {
        router.push("/account");
      },
    },
  });
};

export const notifyHighScore = (
  tNotifications: ReturnType<typeof useTranslations>,
  router: ReturnType<typeof useRouter>
): void => {
  toast(tNotifications("highscore.title"), {
    ...config,
    description: tNotifications("highscore.description"),
    icon: <ChartNoAxesColumnIncreasing style={iconStyle} />,
    action: {
      label: tNotifications("highscore.button"),
      onClick: () => {
        router.push("/account");
      },
    },
  });
};
