 "use client";

import { useState } from "react";

const translations = {
  uk: {
    title: "Підтримка",
    subtitle: "Ми на зв’язку та готові допомогти",
    welcome: "Вітаємо! Напишіть нам, чим можемо допомогти.",
    placeholder: "Напишіть повідомлення…",
    send: "Надіслати",
    note: "Це демонстраційний інтерфейс. Надсилання повідомлень буде підключено на наступних кроках.",
    language: "Мова",
  },
  ru: {
    title: "Поддержка",
    subtitle: "Мы на связи и готовы помочь",
    welcome: "Здравствуйте! Напишите, чем мы можем помочь.",
    placeholder: "Напишите сообщение…",
    send: "Отправить",
    note: "Это демонстрационный интерфейс. Отправка сообщений будет подключена на следующих шагах.",
    language: "Язык",
  },
  pl: {
    title: "Wsparcie",
    subtitle: "Jesteśmy tutaj, aby pomóc",
    welcome: "Witamy! Napisz, w czym możemy pomóc.",
    placeholder: "Napisz wiadomość…",
    send: "Wyślij",
    note: "To wersja demonstracyjna. Wysyłanie wiadomości podłączymy w kolejnych krokach.",
    language: "Język",
  },
  en: {
    title: "Support",
    subtitle: "We’re here and ready to help",
    welcome: "Welcome! Tell us how we can help.",
    placeholder: "Write a message…",
    send: "Send",
    note: "This is a demo interface. Message delivery will be connected in a later step.",
    language: "Language",
  },
  de: {
    title: "Support",
    subtitle: "Wir sind da und helfen gerne",
    welcome: "Willkommen! Wie können wir Ihnen helfen?",
    placeholder: "Nachricht schreiben…",
    send: "Senden",
    note: "Dies ist eine Demo-Oberfläche. Der Nachrichtenversand wird später eingerichtet.",
    language: "Sprache",
  },
} as const;

type Language = keyof typeof translations;

export default function Home() {
  const [language, setLanguage] = useState<Language>("uk");
  const [draft, setDraft] = useState("");
  const t = translations[language];

  return (
    <main className="screen">
      <header className="topbar">
        <div className="avatar">?</div>
        <div className="heading">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
        <label className="language">
          <span className="sr-only">{t.language}</span>
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value as Language)}
            aria-label={t.language}
          >
            <option value="uk">🇺🇦 UA</option>
            <option value="ru">🇷🇺 RU</option>
            <option value="pl">🇵🇱 PL</option>
            <option value="en">🇬🇧 EN</option>
            <option value="de">🇩🇪 DE</option>
          </select>
        </label>
      </header>

      <section className="chat" aria-label="Support chat">
        <div className="date-pill">Сьогодні</div>
        <article className="message support-message">
          <p>{t.welcome}</p>
          <time>12:00</time>
        </article>
        <div className="empty-hint">
          <span className="hint-icon">✦</span>
          <p>{t.note}</p>
        </div>
      </section>

      <form
        className="composer"
        onSubmit={(event) => {
          event.preventDefault();
          setDraft("");
        }}
      >
        <button className="attach" type="button" aria-label="Додати файл" disabled>
          +
        </button>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
        />
        <button className="send" type="submit" disabled={!draft.trim()}>
          ➤
          <span className="sr-only">{t.send}</span>
        </button>
      </form>
    </main>
  );
}
