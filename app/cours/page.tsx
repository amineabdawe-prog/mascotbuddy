import type { Metadata } from "next";
import CourseCatalog from "@/components/CourseCatalog";

export const metadata: Metadata = { title: "Cours" };

export default function CoursesPage() {
  return (
    <section className="shell page-space">
      <header className="page-heading">
        <p className="eyebrow">Catalogue</p>
        <h1>Les cours</h1>
        <p className="lede">Choisissez un sujet et essayez un premier exercice.</p>
      </header>
      <CourseCatalog />
    </section>
  );
}
