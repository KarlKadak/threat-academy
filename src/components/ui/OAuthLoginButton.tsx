"use client";

import { OAuthProvider } from "@/types/auth";
import { useTheme } from "next-themes";
import { FC } from "react";
import styles from "./OAuthLoginButton.module.css";

const ProviderLogoSvgPaths: {
  provider: OAuthProvider;
  svgPath: string;
  hasDarkMode?: boolean;
}[] = [
  {
    provider: "google",
    svgPath:
      "M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z",
  },
  {
    provider: "twitter",
    svgPath:
      "M 2.8671875 3 L 9.7363281 12.818359 L 2.734375 21 L 5.3808594 21 L 10.919922 14.509766 L 15.460938 21 L 21.371094 21 L 14.173828 10.697266 L 20.744141 3 L 18.138672 3 L 12.996094 9.0097656 L 8.7988281 3 L 2.8671875 3 z",
    hasDarkMode: true,
  },
];

export const OAuthLoginButton: FC<{
  provider: OAuthProvider;
  className?: string;
}> = ({ provider, className }) => {
  const { theme } = useTheme();
  const providerLogo = ProviderLogoSvgPaths.find(
    (p) => p.provider === provider
  );
  return (
    <div
      className={`flex justify-center items-center h-[48px] cursor-pointer border rounded ${
        styles.oAuthLoginButton
      } ${
        styles[
          provider +
            (theme === "dark" && providerLogo?.hasDarkMode ? "-dark" : "")
        ]
      } ${className}`}
    >
      <svg
        width="24px"
        height="24px"
        fill="currentColor"
        viewBox="0 0 24 24"
        style={{ width: "24px", height: "24px" }}
      >
        <path
          d={ProviderLogoSvgPaths.find((p) => p.provider === provider)?.svgPath}
        />
      </svg>
    </div>
  );
};
