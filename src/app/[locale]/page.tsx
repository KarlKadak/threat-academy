import { Button } from "@/components/ui/button";
import { ToggleLanguageHomeButton } from "@/components/ui/ToggleLanguageHomeButton";
import { Link } from "@/i18n/navigation";
import { currentUser } from "@clerk/nextjs/server";
import { Trophy, Globe, Shield } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FC, JSX } from "react";

type Props = {
  params: Promise<{ locale: string }>;
};

const Home: FC<Props> = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  setRequestLocale((await params).locale);
  const t = await getTranslations("homepage");
  const user = await currentUser();
  return (
    <div className="items-center justify-items-center h-fit w-full font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] w-full row-start-2 items-center sm:items-center">
        <section className="w-full bg-gradient-to-b from-primary to-primary/0 text-primary-foreground py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t("title")}
            </h1>
            <p className="text-xl mb-8 text-black dark:text-white">
              {t("description")}
            </p>
            <div className="flex flex-col w-fit m-auto items-center gap-4 [&>*]:w-fit">
              <Button size="lg" className="text-lg font-bold" asChild>
                <Link href={user ? "/scenarios" : "/login"}>
                  {t("start-scenario")}
                </Link>
              </Button>
              <ToggleLanguageHomeButton />
            </div>
          </div>
        </section>

        <section>
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              {t("why-title")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard
                icon={<Shield className="w-12 h-12 mb-4 text-primary" />}
                title={t("feature-1-title")}
                description={t("feature-1-description")}
              />
              <FeatureCard
                icon={<Trophy className="w-12 h-12 mb-4 text-primary" />}
                title={t("feature-2-title")}
                description={t("feature-2-description")}
              />
              <FeatureCard
                icon={<Globe className="w-12 h-12 mb-4 text-primary" />}
                title={t("feature-3-title")}
                description={t("feature-3-description")}
              />
            </div>
          </div>
        </section>

        <section className="bg-muted py-20 w-full">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">{t("ready-title")}</h2>
            <p className="text-xl mb-8">{t("ready-description")}</p>
            <Button size="lg" className="text-lg font-bold" asChild>
              <Link href={user ? "/scenarios" : "/login"}>
                {t(user ? "view-scenarios" : "create-account")}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;

type FeatureCardProps = {
  icon: JSX.Element;
  title: string;
  description: string;
};

const FeatureCard: FC<FeatureCardProps> = ({
  icon,
  title,
  description,
}: {
  icon: JSX.Element;
  title: string;
  description: string;
}) => {
  return (
    <div className="bg-muted p-6 rounded-lg text-center">
      <div className="flex justify-center">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p>{description}</p>
    </div>
  );
};
