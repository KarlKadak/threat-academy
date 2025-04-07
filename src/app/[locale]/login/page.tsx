import { LoginCard } from "@/components/ui/LoginCard";
import { FC } from "react";

const LoginPage: FC = () => {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen">
      <LoginCard className="row-start-2" />
    </div>
  );
};

export default LoginPage;
