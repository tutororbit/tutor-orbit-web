import { ButtonLink } from "@/components/layout/button-link";
import { siteConfig } from "@/lib/site-config";

export function TeacherCta() {
  return (
    <section className="mx-auto mt-10 w-full max-w-[1200px] px-4 md:mt-16 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] bg-cta-bg p-6 md:p-10">
        <div className="flex-[1_1_480px]">
          <h2 className="mb-2 text-2xl text-brand-fg md:text-[28px]">Are you a teacher?</h2>
          <p className="max-w-[560px] text-base leading-normal text-cta-text">
            Create a profile, list the subjects and areas you teach, and get enquiries from students nearby.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={siteConfig.registerPath} className="bg-background text-cta-bg hover:bg-brand-soft hover:text-cta-bg">
            Create your profile
          </ButtonLink>
          <ButtonLink
            href="/for-teachers"
            variant="outline"
            className="border-cta-text bg-transparent text-brand-fg hover:bg-transparent hover:text-brand-fg hover:underline"
          >
            How it works for teachers
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
