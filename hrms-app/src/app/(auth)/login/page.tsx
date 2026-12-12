import type { Metadata } from "next";
import { AuthLandingView } from "@/src/features/auth/components/AuthLandingView";

export const metadata: Metadata = {
  title: "Sign In | RJ Groups HRMS",
  description:
    "Sign in to the RJ Groups Human Resource Management System portal.",
};

export default function LoginPage() {
  return <AuthLandingView />;
}
