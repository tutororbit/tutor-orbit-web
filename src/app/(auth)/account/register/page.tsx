import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { RegisterAccountForm } from "@/components/auth/register-account-form";
import { StepHeader } from "@/components/auth/step-header";

export const metadata: Metadata = { title: "Join as a teacher", robots: { index: false, follow: true } };

export default function RegisterPage() {
  return (
    <AuthCard title="Create your teacher account" intro={<StepHeader step={1} />}>
      <RegisterAccountForm />
      <p className="text-[15px]">
        Already registered? <Link href="/account/login">Log in</Link>
      </p>
    </AuthCard>
  );
}
