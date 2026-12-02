"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { emitMascotEvent } from "@/lib/mascotEvents";
import { courses, levels } from "@/data/courses";

type Field = "lastName" | "firstName" | "email" | "course" | "level";
type Errors = Partial<Record<Field, string>>;

const subscribeToHydration = () => () => {};

export default function RegistrationForm() {
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = form.elements.namedItem("email") as HTMLInputElement;
    const nextErrors: Errors = {};

    if (!String(data.get("lastName") ?? "").trim()) nextErrors.lastName = "Indiquez votre nom.";
    if (!String(data.get("firstName") ?? "").trim()) nextErrors.firstName = "Indiquez votre prénom.";
    if (!email.value.trim()) nextErrors.email = "Indiquez une adresse email.";
    else if (email.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) nextErrors.email = "Saisissez une adresse au format nom@exemple.fr.";
    if (!courses.some((course) => course.id === data.get("course"))) nextErrors.course = "Choisissez un cours.";
    if (!levels.some((level) => level === data.get("level"))) nextErrors.level = "Choisissez un niveau.";

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      setSuccess(false);
      setErrors(nextErrors);
      emitMascotEvent("form:error", { errorCount: Object.keys(nextErrors).length });
      requestAnimationFrame(() => (form.elements.namedItem(firstError) as HTMLElement | null)?.focus());
      return;
    }

    form.reset();
    setSuccess(true);
    emitMascotEvent("form:success", {});
  }

  function fieldProps(name: Field) {
    return { id: name, name, required: true, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined };
  }

  function errorFor(name: Field) {
    return errors[name] && <span className="field-error" id={`${name}-error`}>{errors[name]}</span>;
  }

  return (
    <form className="panel form-panel" noValidate onSubmit={submit} onReset={() => {
      setErrors({});
      setSuccess(false);
    }} onChange={() => setSuccess(false)}>
      <noscript>Activez JavaScript pour utiliser ce formulaire de démonstration.</noscript>
      <fieldset disabled={!hydrated}>
        <div className="form-row">
          <label htmlFor="lastName">Nom<input {...fieldProps("lastName")} autoComplete="family-name" />{errorFor("lastName")}</label>
          <label htmlFor="firstName">Prénom<input {...fieldProps("firstName")} autoComplete="given-name" />{errorFor("firstName")}</label>
        </div>
        <label htmlFor="email">Adresse email<input {...fieldProps("email")} type="email" autoComplete="email" />{errorFor("email")}</label>
        <label htmlFor="course">Cours
          <select {...fieldProps("course")} defaultValue="">
            <option value="" disabled>Choisissez un cours</option>
            {courses.map((course) => <option value={course.id} key={course.id}>{course.title}</option>)}
          </select>
          {errorFor("course")}
        </label>
        <label htmlFor="level">Niveau
          <select {...fieldProps("level")} defaultValue="">
            <option value="" disabled>Choisissez un niveau</option>
            {levels.map((level) => <option key={level}>{level}</option>)}
          </select>
          {errorFor("level")}
        </label>
        <div className="form-actions"><button className="button" type="submit">S’inscrire <span aria-hidden="true">↗</span></button><button className="text-link" type="reset">Réinitialiser</button></div>
      </fieldset>
      <div role="status">{success && <p className="feedback correct">Inscription de démonstration confirmée.</p>}</div>
    </form>
  );
}
