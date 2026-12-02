# Intégrer la mascotte à SmartGuide

Dans `app/layout.tsx`, montez votre composant dans `<div id="mascot-slot" />`, qui précède `<PageReady />`. Le layout racine garde ce composant monté pendant la navigation. Dans votre composant client, inscrivez les écouteurs dans un `useEffect` et désinscrivez-les au démontage.

Les événements sont des `CustomEvent` envoyés sur `window`. Importez `emitMascotEvent` depuis `@/lib/mascotEvents` pour les exemples d’émission. TypeScript déduit le type de `event.detail` avec `window.addEventListener`. Les numéros de question commencent à 1.

| Événement | Déclenchement et données | Exemple d’émission | Exemple d’écoute |
|---|---|---|---|
| `page:ready` | Au premier affichage et à chaque changement de chemin. `pathname` contient le chemin seul. | `emitMascotEvent("page:ready", { pathname: "/cours" })` | `window.addEventListener("page:ready", e => console.log(e.detail.pathname))` |
| `course:selected` | À l’ouverture d’une leçon, y compris par un lien direct. `courseId` et `level` proviennent du catalogue. | `emitMascotEvent("course:selected", { courseId: "html", level: "Débutant" })` | `window.addEventListener("course:selected", e => console.log(e.detail.courseId))` |
| `course:no-results` | Quand le catalogue passe à zéro résultat. `level` vaut le filtre actif ou `null`. | `emitMascotEvent("course:no-results", { level: null })` | `window.addEventListener("course:no-results", e => console.log(e.detail.level))` |
| `form:error` | À chaque tentative d’inscription invalide. `errorCount` donne le nombre de champs à corriger. | `emitMascotEvent("form:error", { errorCount: 2 })` | `window.addEventListener("form:error", e => console.log(e.detail.errorCount))` |
| `form:success` | Après validation de l’inscription simulée. `detail` est vide. | `emitMascotEvent("form:success", {})` | `window.addEventListener("form:success", e => console.log(e.type))` |
| `quiz:started` | Au lancement ou au redémarrage du quiz. `total` indique le nombre de questions. | `emitMascotEvent("quiz:started", { total: 5 })` | `window.addEventListener("quiz:started", e => console.log(e.detail.total))` |
| `quiz:correct` | Lorsqu’une réponse correcte est validée. `question` contient son numéro. | `emitMascotEvent("quiz:correct", { question: 1 })` | `window.addEventListener("quiz:correct", e => console.log(e.detail.question))` |
| `quiz:incorrect` | Lorsqu’une réponse incorrecte est validée. `question` contient son numéro. | `emitMascotEvent("quiz:incorrect", { question: 2 })` | `window.addEventListener("quiz:incorrect", e => console.log(e.detail.question))` |
| `quiz:completed` | Au passage à l’écran de résultat. `score` et `total` indiquent les bonnes réponses et le nombre de questions. | `emitMascotEvent("quiz:completed", { score: 4, total: 5 })` | `window.addEventListener("quiz:completed", e => console.log(e.detail.score))` |

Exemple avec désinscription automatique de l’écouteur au démontage.

```tsx
"use client";

import { useEffect } from "react";
import type { MascotEventDetails } from "@/lib/mascotEvents";

export function useCourseSelection(
  onCourse: (detail: MascotEventDetails["course:selected"]) => void,
) {
  useEffect(() => {
    const listener = (event: WindowEventMap["course:selected"]) => onCourse(event.detail);
    window.addEventListener("course:selected", listener);
    return () => window.removeEventListener("course:selected", listener);
  }, [onCourse]);
}
```

Les événements contiennent uniquement des données de navigation, de catalogue et de progression. Gardez les noms, les adresses email et le texte saisi dans la recherche hors des événements.
