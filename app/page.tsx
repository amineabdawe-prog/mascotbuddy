import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/data/courses";

export default function Home() {
  return (
    <>
      <section className="shell hero">
        <div>
          <p className="eyebrow">Apprendre à coder</p>
          <h1>Vos premiers pas <br />dans le <em>code.</em></h1>
          <p className="lede">Découvrez les bases du développement avec des cours courts, des exemples à essayer et un quiz pour faire le point.</p>
          <Link className="button" href="/cours">Découvrir les cours <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit" />
          <div className="art-window">
            <div className="art-bar"><i /><i /><i /><span>index.html</span></div>
            <div className="art-code"><span>&lt;main&gt;</span><br />&nbsp;&nbsp;&lt;h1&gt;<br />&nbsp;&nbsp;&nbsp;&nbsp;Bonjour, le web !<br />&nbsp;&nbsp;&lt;/h1&gt;<br /><span>&lt;/main&gt;</span></div>
          </div>
          <span className="art-star">✳</span>
          <span className="art-tag">&lt;/&gt;</span>
        </div>
      </section>

      <section className="intro-band">
        <div className="shell intro-inner">
          <h2>Du premier balisage <br />au travail en équipe</h2>
          <p>SmartGuide est une plateforme de démonstration pour découvrir six outils du développement. Choisissez un cours selon votre niveau, lisez l’exemple puis mettez-le en pratique.</p>
        </div>
      </section>

      <section className="shell section-space">
        <div className="section-heading"><h2>Cours populaires</h2><Link className="text-link" href="/cours">Voir tous les cours ↗</Link></div>
        <div className="card-grid">
          {courses.slice(0, 3).map((course) => (
            <CourseCard key={course.id} course={course}>
              <Link className="text-link" href={`/cours#${course.id}`}>Commencer <span className="sr-only">{course.title}</span> <span aria-hidden="true">↗</span></Link>
            </CourseCard>
          ))}
        </div>
      </section>

      <section className="benefits-band">
        <div className="shell section-space">
          <h2>Apprenez à votre rythme</h2>
          <div className="card-grid benefits">
            <div><h3>Des cours courts</h3><p>Repérez la durée et le niveau avant de choisir votre prochaine leçon.</p></div>
            <div><h3>Des exemples concrets</h3><p>Partez d’un extrait de code et adaptez-le avec un exercice.</p></div>
            <div><h3>Un retour immédiat</h3><p>Vérifiez vos acquis avec cinq questions expliquées.</p><Link className="text-link" href="/quiz">Essayer le quiz ↗</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
