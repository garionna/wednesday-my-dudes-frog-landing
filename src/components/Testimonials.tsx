import type { FC } from "react";

type Testimonial = {
  name: string;
  title: string;
  avatar: string;
  quote: string;
  tag: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Gribbert",
    title: "Лягушка-офисник",
    avatar: "🐸",
    tag: "Каждую среду с 2016",
    quote:
      "Раньше середина недели была просто середина недели. Теперь это мой официальный день кричать в монитор и делать вид, что так и задумано."
  },
  {
    name: "Жаба Галина",
    title: "Соседка по болоту",
    avatar: "🐸",
    tag: "Скептик, но с нами",
    quote:
      "Сначала думала: «Опять ваши интернеты». А теперь по средам варю болото-суп, включаю мемы и кричу вместе с ними."
  },
  {
    name: "Pixel Pepe",
    title: "Мем-персонаж",
    avatar: "🐸",
    tag: "Фуллтайм мем",
    quote:
      "Приятно знать, что в этот конкретный день меня используют по назначению — как часть большого зелёного ритуала."
  },
  {
    name: "Corporate Frog",
    title: "HR в болоте",
    avatar: "🐸",
    tag: "Ведёт тимбилдинги",
    quote:
      "Внедрили в компании традицию: по средам в зуме все ставят лягушку вместо аватарки. Уровень выгорания упал, уровень квакания вырос."
  }
];

export const Testimonials: FC = () => {
  return (
    <section id="testimonials" className="section-padding">
      <div className="section-container space-y-8">
        <div className="max-w-2xl space-y-3">
          <span className="badge">Отзывы</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight">
            Что говорят другие обитатели болота
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Мы могли бы сами рассказать, какие мы классные. Но лучше пусть это сделают
            лягушки, жабы и мемы, которые уже официально присоединились к срединому культу.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="card flex flex-col gap-4 hover:-translate-y-1 hover:border-emerald-400/40 transition-transform"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-emerald-500/90 flex items-center justify-center text-2xl">
                    {t.avatar}
                  </div>
                  <div className="text-xs">
                    <p className="font-semibold text-slate-100">{t.name}</p>
                    <p className="text-slate-400">{t.title}</p>
                  </div>
                </div>
                <span className="rounded-full bg-slate-900/80 px-3 py-1 text-[0.65rem] text-emerald-100 border border-slate-700/80">
                  {t.tag}
                </span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">“{t.quote}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};


