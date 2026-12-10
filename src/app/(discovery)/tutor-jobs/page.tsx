import type { Metadata } from "next";
import { JobsLandingPageRoute, jobsMetadata } from "@/lib/jobs-route";

const noParams = Promise.resolve({});

export function generateMetadata({ searchParams }: PageProps<"/tutor-jobs">): Promise<Metadata> {
  return jobsMetadata({ params: noParams, searchParams });
}

export default function TutorJobsHub({ searchParams }: PageProps<"/tutor-jobs">) {
  return <JobsLandingPageRoute params={noParams} searchParams={searchParams} />;
}
