import type { FC, FormEvent } from "react";
import { useState } from "react";

export const Contacts: FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacts" className="section-padding">
      <div className="section-container grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start">
        <div className="space-y-6">
          <span className="badge">Контакты</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight">
            Напиши в официальный штаб лягушек
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Желаешь вступить в культ, предложить новый мем, пожаловаться на отсутствие
            среды или просто поквакать в ответ? Наше болото всегда онлайн.
          </p>

          <form
            onSubmit={handleSubmit}
            className="card space-y-4"
            aria-label="Форма контакта с Лягушачьим Советом"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-semibold text-slate-200">
                  Имя или лягушачий псевдоним
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Например, Supreme Tadpole"
                  className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-frog-lime/70 focus:border-transparent"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-slate-200">
                  Почта болота
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="swamp@wednesday.frog"
                  className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-frog-lime/70 focus:border-transparent"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="topic" className="text-xs font-semibold text-slate-200">
                Повод обращения
              </label>
              <select
                id="topic"
                name="topic"
                className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-frog-lime/70 focus:border-transparent"
                defaultValue="wednesday"
              >
                <option value="wednesday">Хочу официально признать, что сегодня среда</option>
                <option value="meme">Предложить новый мемный ритуал</option>
                <option value="complaint">Пожаловаться на отсутствие среды на календаре</option>
                <option value="other">Другое болотное дело</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-xs font-semibold text-slate-200">
                Сообщение Совету
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Официальный крик, предложения, пожелания к болоту..."
                className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-frog-lime/70 focus:border-transparent resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto pill-link justify-center bg-frog-green/10"
            >
              Отправить квак
              <span className="text-lg">📨</span>
            </button>

            {submitted && (
              <p className="text-xs text-emerald-200 flex items-center gap-2">
                <span className="text-lg">✅</span>
                Ваше послание отправлено в ближайшее цифровое болото. Ответ придёт, как
                только Совет закончит кричать.
              </p>
            )}
          </form>
        </div>

        <aside className="space-y-5">
          <div className="card space-y-3 text-sm">
            <h3 className="text-sm font-semibold text-slate-100">Официальные каналы</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Почта болота</span>
                <a
                  href="mailto:swamp@wednesday.frog"
                  className="text-frog-lime hover:underline"
                >
                  swamp@wednesday.frog
                </a>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Мем-отдел</span>
                <a
                  href="mailto:memes@frog.cult"
                  className="text-frog-lime hover:underline"
                >
                  memes@frog.cult
                </a>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Техподдержка болота</span>
                <a
                  href="mailto:support@swamp.help"
                  className="text-frog-lime hover:underline"
                >
                  support@swamp.help
                </a>
              </li>
            </ul>
          </div>

          <div className="card space-y-3 text-sm">
            <h3 className="text-sm font-semibold text-slate-100">Соцсети / болота</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center justify-between gap-3">
                <span>SwampTok</span>
                <span className="rounded-full bg-slate-900/80 px-2 py-1 border border-slate-700/80">
                  @itswednesday.frog
                </span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Frogstagram</span>
                <span className="rounded-full bg-slate-900/80 px-2 py-1 border border-slate-700/80">
                  @wednesday.my.dudes
                </span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Telegram-болото</span>
                <span className="rounded-full bg-slate-900/80 px-2 py-1 border border-slate-700/80">
                  @official_swamp_chat
                </span>
              </li>
            </ul>
            <p className="text-[0.7rem] text-slate-400">
              Все ссылки мемные и условные, но вы можете заменить их на реальные каналы
              вашего проекта.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};


