"use client";

import { useEffect, useRef, useState } from "react";
import { emitMascotEvent } from "@/lib/mascotEvents";
import { questions } from "@/data/questions";

export default function Quiz() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const locked = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const total = questions.length;
  const finished = index === total;
  const question = questions[index];
  const answer = answers[index];
  const score = answers.filter((choice, i) => choice === questions[i].answer).length;

  useEffect(() => {
    if (started) heading.current?.focus();
  }, [started, index]);

  function start() {
    locked.current = false;
    setIndex(0);
    setAnswers([]);
    setStarted(true);
    emitMascotEvent("quiz:started", { total });
  }

  function choose(choice: number) {
    if (locked.current) return;
    locked.current = true;
    setAnswers([...answers, choice]);
    emitMascotEvent(choice === question.answer ? "quiz:correct" : "quiz:incorrect", { question: index + 1 });
  }

  function next() {
    if (!locked.current || answer === undefined) return;
    locked.current = false;
    setIndex(index + 1);
    if (index + 1 === total) emitMascotEvent("quiz:completed", { score, total });
  }

  if (!started) {
    return <div className="panel quiz-panel"><h2>Prêt à commencer ?</h2><p>Choisissez une réponse par question. Une explication s’affiche dès que vous avez répondu.</p><button className="button" onClick={start}>Commencer le quiz ↗</button></div>;
  }

  if (finished) {
    return (
      <div className="panel quiz-panel">
        <p className="eyebrow">Résultat</p>
        <h2 ref={heading} tabIndex={-1}>{score} / {total}</h2>
        <p>{score === total ? "Bravo, vous maîtrisez les bases abordées dans ce quiz !" : score >= 3 ? "Bien joué ! Relisez les explications des questions qui vous ont fait hésiter." : "Chaque essai aide à progresser. Revoyez les cours HTML, CSS et JavaScript, puis réessayez."}</p>
        <button className="button" onClick={start}>Recommencer</button>
      </div>
    );
  }

  return (
    <div className="panel quiz-panel">
      <p className="eyebrow">Question {index + 1} / {total}</p>
      <progress aria-label="Questions traitées" max={total} value={answers.length} />
      <h2 ref={heading} tabIndex={-1}>{question.prompt}</h2>
      <div className="answers" role="group" aria-label="Réponses possibles">
        {question.options.map((option, i) => (
          <button key={option} aria-disabled={answer !== undefined} className={answer === i ? "chosen" : ""} onClick={() => choose(i)}>
            <span aria-hidden="true">{"ABCD"[i]}</span> {option}
          </button>
        ))}
      </div>
      <div role="status">
        {answer !== undefined && <p className={answer === question.answer ? "feedback correct" : "feedback incorrect"}>
          <strong>{answer === question.answer ? "Bonne réponse !" : "Réponse incorrecte."}</strong> {question.explanation}
        </p>}
      </div>
      <button className="button" disabled={answer === undefined} onClick={next}>{index + 1 === total ? "Voir mon score" : "Question suivante"} <span aria-hidden="true">→</span></button>
    </div>
  );
}
