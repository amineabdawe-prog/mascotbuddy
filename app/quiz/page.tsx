import type { Metadata } from "next";
import Quiz from "@/components/Quiz";

export const metadata: Metadata = { title: "Quiz" };

export default function QuizPage() {
  return (
    <section className="shell page-space split-page">
      <header className="page-heading">
        <p className="eyebrow">Mise en pratique</p>
        <h1>Le quiz du web.</h1>
        <p className="lede">Cinq questions sur HTML, CSS et JavaScript pour faire le point sur vos acquis.</p>
      </header>
      <Quiz />
    </section>
  );
}
