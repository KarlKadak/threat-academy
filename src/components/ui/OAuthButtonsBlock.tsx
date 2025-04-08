"use client";

import { FC } from "react";
import { OAuthLoginButton } from "./OAuthLoginButton";
import * as Clerk from "@clerk/elements/common";
import * as SignIn from "@clerk/elements/sign-in";

export const OAuthButtonsBlock: FC = () => {
  return (
    <div className="flex items-center justify-center">
      <SignIn.Root>
        <div className="flex flex-col h-fit w-full gap-4 justify-center align-center">
          <Clerk.Connection name="google">
            <OAuthLoginButton provider="google" />
          </Clerk.Connection>
          <Clerk.Connection name="x">
            <OAuthLoginButton provider="twitter" />
          </Clerk.Connection>
          <Clerk.Connection name="discord">
            <OAuthLoginButton provider="discord" />
          </Clerk.Connection>
          <Clerk.Connection name="github">
            <OAuthLoginButton provider="github" />
          </Clerk.Connection>
        </div>
        <Clerk.GlobalError className="block text-sm text-red-400" />
      </SignIn.Root>
    </div>
  );
};
