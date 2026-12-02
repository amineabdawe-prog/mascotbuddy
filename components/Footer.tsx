import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div><Link href="/" className="brand"><span className="brand-mark" aria-hidden="true">✳</span> SmartGuide</Link><p>Un projet de l’équipe MascotBuddy · Nuit de l’Info 2026</p></div>
        <nav aria-label="Navigation de pied de page"><Link href="/cours">Les cours</Link><Link href="/quiz">Le quiz</Link><Link href="/inscription">S’inscrire</Link></nav>
      </div>
    </footer>
  );
}
