"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { emitMascotEvent } from "@/lib/mascotEvents";
import CourseCard from "@/components/CourseCard";
import { courses, levels, type Level } from "@/data/courses";

function subscribeToHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export default function CourseCatalog() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<Level | "">("");
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const wasEmpty = useRef(false);
  const lesson = useRef<HTMLElement>(null);
  const matches = courses.filter((course) =>
    (!level || course.level === level) &&
    normalize(`${course.title} ${course.description}`).includes(normalize(query.trim()))
  );
  const selected = courses.find((course) => `#${course.id}` === hash);

  useEffect(() => {
    if (!selected) return;
    lesson.current?.focus();
    emitMascotEvent("course:selected", { courseId: selected.id, level: selected.level });
  }, [selected]);

  useEffect(() => {
    if (!matches.length && !wasEmpty.current) {
      emitMascotEvent("course:no-results", { level: level || null });
    }
    wasEmpty.current = !matches.length;
  }, [matches.length, level]);

  return (
    <>
      <div className="filters">
        <label htmlFor="course-query">Rechercher un cours
          <input id="course-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex. JavaScript" />
        </label>
        <label htmlFor="course-level">Niveau
          <select id="course-level" value={level} onChange={(event) => {
            const value = event.target.value;
            setLevel(levels.find((option) => option === value) ?? "");
          }}>
            <option value="">Tous les niveaux</option>
            {levels.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <p id="resultats" tabIndex={-1} className="result-count" role="status">
        {matches.length ? `${matches.length} cours disponibles` : "Aucun cours ne correspond à votre recherche."}
      </p>
      {selected && (
        <section className="panel lesson" id={selected.id} tabIndex={-1} ref={lesson} aria-labelledby="lesson-title">
          <a className="text-link lesson-close" href="#resultats">Fermer la leçon</a>
          <p className="eyebrow">{selected.level} · {selected.duration}</p>
          <h2 id="lesson-title">{selected.title}</h2>
          <p>{selected.lesson}</p>
          <pre><code>{selected.example}</code></pre>
          <h3>À vous de jouer</h3>
          <p>{selected.practice}</p>
        </section>
      )}
      <div className="card-grid">
        {matches.map((course) => (
          <CourseCard key={course.id} course={course}>
            <a className="text-link" href={`#${course.id}`}>Commencer <span className="sr-only">{course.title}</span> <span aria-hidden="true">↗</span></a>
          </CourseCard>
        ))}
      </div>
    </>
  );
}
