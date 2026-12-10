import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/auth-card";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false, follow: true } };

export default function ResetPasswordPage() {
  return (
    <AuthCard title="Choose a new password" intro="Enter the code we sent to your mobile or email.">
      <ResetPasswordForm />
    </AuthCard>
  );
}
