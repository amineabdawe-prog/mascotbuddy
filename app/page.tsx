"use client";

import { useState } from "react";

type Language = "ar" | "en" | "fr" | "es";

const translations = {
  ar: {
    title: "مرحباً بك في MascotBuddy!",
    subtitle: "مساعدك الرقمي الودود",
    button: "قل مرحباً!",
    message: "مرحباً! أنا MascotBuddy. سعيد بلقائك! ❤️",
  },
  en: {
    title: "Welcome to MascotBuddy!",
    subtitle: "Your friendly digital assistant.",
    button: "Say Hello!",
    message: "Hello! I'm MascotBuddy. Nice to meet you! ❤️",
  },
  fr: {
    title: "Bienvenue sur MascotBuddy !",
    subtitle: "Votre assistant numérique amical.",
    button: "Dire bonjour !",
    message: "Bonjour ! Je suis MascotBuddy. Ravi de vous rencontrer ! ❤️",
  },
  es: {
    title: "¡Bienvenido a MascotBuddy!",
    subtitle: "Tu asistente digital amigable.",
    button: "¡Di hola!",
    message: "¡Hola! Soy MascotBuddy. ¡Encantado de conocerte! ❤️",
  },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("ar");
  const [message, setMessage] = useState("");

  const t = translations[language];

  return (
    <main
      dir={language === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-purple-50 flex flex-col items-center justify-center p-8"
    >
      <select
        value={language}
        onChange={(e) => {
          setLanguage(e.target.value as Language);
          setMessage("");
        }}
        className="mb-8 rounded-lg border border-purple-300 p-3 bg-white"
      >
        <option value="ar">🇸🇦 العربية</option>
        <option value="en">🇬🇧 English</option>
        <option value="fr">🇫🇷 Français</option>
        <option value="es">🇪🇸 Español</option>
      </select>

      <h1 className="text-4xl font-bold text-purple-700 text-center">
        {t.title}
      </h1>

      <p className="mt-4 text-lg text-gray-600 text-center">
        {t.subtitle}
      </p>

      <div className="mt-8 text-8xl">🤖</div>

      <button
        onClick={() => setMessage(t.message)}
        className="mt-8 rounded-xl bg-purple-600 px-6 py-3 text-white hover:bg-purple-700"
      >
        {t.button}
      </button>

      {message && (
        <p className="mt-6 text-xl font-semibold text-purple-700 text-center">
          {message}
        </p>
      )}
    </main>
  );
}