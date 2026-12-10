import { Container } from "@/components/layout/container";
import { TeacherListSkeleton } from "@/components/teacher/teacher-card-skeleton";

export default function Loading() {
  return (
    <Container className="flex flex-col gap-4 py-8">
      <div className="h-9 w-2/3 animate-pulse rounded bg-chip" aria-hidden="true" />
      <TeacherListSkeleton />
    </Container>
  );
}
