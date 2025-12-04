import type { FC } from "react";

type PawItem = {
  id: number;
  label: string;
  vibe: string;
  rarity: string;
  imageUrl: string;
};

const paws: PawItem[] = [
  {
    id: 1,
    label: "Классическая болотная лапка",
    vibe: "идеальна для мягкого хлебушка и клавиатуры",
    rarity: "Common",
    imageUrl: "https://images.pexels.com/photos/847393/pexels-photo-847393.jpeg"
  },
  {
    id: 2,
    label: "Неоновая лапка ночного квакера",
    vibe: "подсвечивает путь к холодильнику",
    rarity: "Rare",
    imageUrl: "https://images.pexels.com/photos/45863/frog-macro-amphibian-green-45863.jpeg"
  },
  {
    id: 3,
    label: "Лапка-стартапер",
    vibe: "питчить идеи, листать слайды, хлопать по треку",
    rarity: "Epic",
    imageUrl: "https://images.pexels.com/photos/209087/pexels-photo-209087.jpeg"
  },
  {
    id: 4,
    label: "Лапка-интроверт",
    vibe: "обнимать кружку чая и смотреть в окно",
    rarity: "Uncommon",
    imageUrl: "https://images.pexels.com/photos/2130873/pexels-photo-2130873.jpeg"
  },
  {
    id: 5,
    label: "Пиксельная лапка",
    vibe: "прописана в 32х32 пикселях, но душа широкая",
    rarity: "Legendary",
    imageUrl: "https://images.pexels.com/photos/209089/pexels-photo-209089.jpeg"
  },
  {
    id: 6,
    label: "Лапка-дипломат",
    vibe: "давить на кнопки лифта, но мягко",
    rarity: "Rare",
    imageUrl: "https://images.pexels.com/photos/33335/frog-macro-amphibian-green.jpg"
  }
];

export const PawsGallery: FC = () => {
  return (
    <section id="paws" className="section-padding">
      <div className="section-container space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3 max-w-2xl">
            <span className="badge">Beautiful Frog Paws Gallery</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight">
              Галерея красивых лягушачьих лапок
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Здесь живут наши любимые лапки — каждая с характером, историей и уровнем
              мемности, достойным пантеона лягушачьего культа.
            </p>
          </div>
          <div className="text-xs text-slate-400 max-w-sm">
            <p>
              Подсказка от Совета: да, эти лапки можно рассматривать вместо того, чтобы
              делать дела. Это считается болотной медитацией.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paws.map((paw) => (
            <figure
              key={paw.id}
              className="group card overflow-hidden flex flex-col gap-3 hover:-translate-y-1 hover:border-frog-lime/50 transition-transform"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 border border-frog-green/30 group-hover:border-frog-green/60 transition-colors">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(52,211,153,0.28),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(56,189,248,0.26),_transparent_55%)]" />
                <img
                  src={paw.imageUrl}
                  alt={paw.label}
                  className="relative h-full w-full object-cover object-center mix-blend-screen group-hover:scale-[1.03] transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-slate-200 border border-slate-700/80">
                  {paw.rarity}
                </div>
                <div className="absolute right-3 bottom-3 rounded-full bg-slate-950/80 px-3 py-1 text-[0.65rem] text-emerald-200 border border-emerald-400/40">
                  ID #{paw.id.toString().padStart(3, "0")}
                </div>
              </div>
              <figcaption className="space-y-1">
                <p className="text-sm font-semibold text-slate-100">
                  Имя лапки: <span className="text-emerald-200">{paw.label}</span>
                </p>
                <p className="text-xs text-slate-400">
                  Настроение: <span className="text-slate-200">{paw.vibe}</span>
                </p>
                <p className="text-[0.7rem] text-slate-500">
                  Уровень мемности: <span className="text-emerald-300">{paw.rarity}</span>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};


