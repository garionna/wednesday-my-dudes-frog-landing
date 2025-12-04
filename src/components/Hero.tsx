import type { FC } from "react";

export const Hero: FC = () => {
  return (
    <section className="section-padding">
      <div className="section-container grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center">
        <div className="space-y-6">
          <span className="badge">
            <span className="h-2 w-2 rounded-full bg-frog-lime animate-pulse" />
            Live from the Swamp — It&apos;s Wednesday
          </span>
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight leading-[1.05]">
              It&apos;s Wednesday,
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-frog-green via-frog-lime to-sky-400">
                my dudes!
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-200 max-w-xl">
              Добро пожаловать на официальный лягушачий портал. Здесь мы законно кричим,
              прыгаем, созерцаем болото и напоминаем миру, какой сегодня день.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#contacts" className="pill-link text-base">
              Признать, что сегодня среда
              <span className="text-xl">🕳️</span>
            </a>
            <a
              href="#paws"
              className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-frog-lime transition-colors"
            >
              Смотреть галерею лапок
              <span className="text-lg animate-frog-wiggle origin-bottom">🖐️🐸</span>
            </a>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              100% сертифицированный мем-культ лягушек
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Поддерживаем каждый год в интернете с 2014
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="card relative overflow-hidden aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5]">
            <img
              src="https://images.pexels.com/photos/847393/pexels-photo-847393.jpeg"
              alt="Frog Council Online"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-emerald-900/40 to-transparent" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-slate-900/80 border border-emerald-400/50 px-4 py-1 text-[0.65rem] uppercase tracking-[0.22em] text-emerald-200">
                  Frog Council Online
                </span>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-300/40 px-3 py-1 text-[0.65rem] text-emerald-100">
                  Live feed • on air
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/80">
                  статус болота
                </p>
                <p className="text-3xl sm:text-4xl font-semibold text-emerald-50 leading-tight">
                  «Сегодня среда, и мы официально кричим для всей планеты».
                </p>
                <p className="text-sm text-slate-200/90">
                  Ежесредний прямой эфир Совета: проверяем уровень влажности, заряжаем мемы и
                  подтверждаем, что мир готов к коллективному «AAaaAAAA».
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 text-xs text-slate-200">
                <div className="rounded-2xl bg-slate-950/70 border border-slate-800/80 px-4 py-3 flex flex-col gap-1">
                  <span className="text-[0.6rem] uppercase tracking-[0.28em] text-slate-400">
                    Онлайн лягушек
                  </span>
                  <span className="text-2xl font-bold text-emerald-300">4 207</span>
                  <span className="text-[0.7rem] text-slate-400">присоединились к трансляции</span>
                </div>
                <div className="rounded-2xl bg-slate-950/70 border border-slate-800/80 px-4 py-3 flex flex-col gap-1">
                  <span className="text-[0.6rem] uppercase tracking-[0.28em] text-slate-400">
                    Настроение болота
                  </span>
                  <span className="text-lg font-semibold text-emerald-200">
                    Свежо + мемно + слегка влажно
                  </span>
                  <span className="text-[0.7rem] text-slate-400">подходит для хорового «It’s Wednesday»</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


