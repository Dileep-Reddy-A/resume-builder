import type { Metadata } from "next";
import { SignUpForm } from "@/features/auth/components/sign-up-form";

export const metadata: Metadata = { title: "Create Account" };

export default function RegisterPage() {
  return <SignUpForm />;
}
