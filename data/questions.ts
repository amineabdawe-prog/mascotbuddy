export const questions = [
  { prompt: "À quoi sert principalement HTML ?", options: ["Stocker des données", "Structurer le contenu d’une page", "Animer des boutons", "Chiffrer les emails"], answer: 1, explanation: "HTML décrit la structure d’une page, par exemple ses titres, paragraphes et liens." },
  { prompt: "Quelle propriété CSS change la couleur du texte ?", options: ["background-color", "font-size", "text-align", "color"], answer: 3, explanation: "La propriété color définit la couleur de premier plan, dont celle du texte." },
  { prompt: "Quel langage permet de réagir au clic avec une fonction dans le navigateur ?", options: ["JavaScript", "HTML", "SQL", "CSS"], answer: 0, explanation: "JavaScript peut associer une fonction à un événement comme click." },
  { prompt: "Quel élément HTML crée un lien vers une autre page ?", options: ["<img>", "<p>", "<a>", "<section>"], answer: 2, explanation: "L’élément <a> utilise son attribut href pour indiquer la destination." },
  { prompt: "Quel attribut donne une alternative textuelle à une image ?", options: ["src", "alt", "width", "class"], answer: 1, explanation: "L’attribut alt donne un texte de remplacement pour une image informative." },
] as const;
