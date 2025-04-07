"use client";

import { FC, useState } from "react";
import { Button } from "./button";
import { useClerk } from "@clerk/nextjs";

export const LogoutButton: FC = () => {
  const { signOut } = useClerk();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleLogout = () => {
    setIsSigningOut(true);
    signOut({ redirectUrl: "/" });
    setIsSigningOut(false);
  };
  // Use the isSigningOut state to disable the button or show a loading spinner
  return (
    <Button
      onClick={handleLogout}
      className={`cursor-pointer ${isSigningOut ? "opacity-50" : ""}`}
      disabled={isSigningOut}
    >
      {isSigningOut ? "Logging out..." : "Logout"}
    </Button>
  );
};
