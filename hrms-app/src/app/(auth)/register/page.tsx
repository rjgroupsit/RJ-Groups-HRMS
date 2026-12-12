import RegisterForm from "@/src/features/auth/components/RegisterForm";
import { AuthLandingView } from "@/src/features/auth/components/AuthLandingView";
import { RegisterLandingView } from "@/src/features/auth/components/RegisterLandingView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | RJ Groups HRMS",
  description:
    "Sign in to the RJ Groups Human Resource Management System portal.",
};
export default function RegisterPage() {
  return <RegisterLandingView />;
}