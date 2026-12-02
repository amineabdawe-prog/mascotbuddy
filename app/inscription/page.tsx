import type { Metadata } from "next";
import RegistrationForm from "@/components/RegistrationForm";

export const metadata: Metadata = { title: "Inscription" };

export default function RegistrationPage() {
  return (
    <section className="shell page-space split-page">
      <header className="page-heading">
        <p className="eyebrow">Inscription</p>
        <h1>Choisissez votre prochain cours.</h1>
        <p className="lede">Ce formulaire de démonstration fonctionne dans votre navigateur. Vous pouvez utiliser un nom et une adresse fictifs.</p>
      </header>
      <RegistrationForm />
    </section>
  );
}
