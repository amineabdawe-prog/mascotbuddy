import type { CourseId, Level } from "@/data/courses";

export type MascotEventDetails = {
  "page:ready": { pathname: string };
  "course:selected": { courseId: CourseId; level: Level };
  "course:no-results": { level: Level | null };
  "form:error": { errorCount: number };
  "form:success": Record<string, never>;
  "quiz:started": { total: number };
  "quiz:correct": { question: number };
  "quiz:incorrect": { question: number };
  "quiz:completed": { score: number; total: number };
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- Merge custom events into the DOM declarations.
  interface WindowEventMap extends MascotEventMap {}
}

type MascotEventMap = {
  [Name in keyof MascotEventDetails]: CustomEvent<MascotEventDetails[Name]>;
};

export function emitMascotEvent<Name extends keyof MascotEventDetails>(
  name: Name,
  detail: MascotEventDetails[Name],
) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(name, { detail }));
}
