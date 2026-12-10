import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/auth-card";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = { title: "Reset your password", robots: { index: false, follow: true } };

export default function ForgotPasswordPage() {
  return (
    <AuthCard title="Reset your password" intro="Enter the mobile number or email on your account. We'll send a 6-digit code.">
      <ForgotPasswordForm />
    </AuthCard>
  );
}
