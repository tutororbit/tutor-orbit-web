import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Teacher login", robots: { index: false, follow: true } };

export default function LoginPage() {
  return (
    <div className="grid w-full max-w-[1000px] items-start gap-10 md:grid-cols-[1fr_440px]">
      <section className="hidden flex-col gap-3 pt-6 md:flex">
        <h2 className="text-[34px] leading-tight">Students near you are looking for a tutor.</h2>
        <p className="text-lg text-muted-foreground">Log in to see enquiries sent to you, matching tuition jobs and your coin balance.</p>
      </section>
      <AuthCard title="Teacher login" intro="For teachers only. Students and parents don't need an account.">
        <Suspense>
          <LoginForm />
        </Suspense>
        <p className="text-[15px]">
          New teacher? <Link href="/account/register">Create a free profile</Link>
        </p>
      </AuthCard>
    </div>
  );
}
