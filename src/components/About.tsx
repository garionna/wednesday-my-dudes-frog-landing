import type { FC } from "react";

export const About: FC = () => {
  return (
    <section id="about" className="section-padding">
      <div className="section-container grid gap-10 lg:grid-cols-2 items-start">
        <div className="space-y-4">
          <span className="badge">О нас</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight">
            Мы — Лягушачий Совет Среды
          </h2>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            Когда-то давно один человечек крикнул в камеру: &quot;It&apos;s Wednesday, my
            dudes&quot;. Эхо этого крика разбудило древних духов болота. С тех пор каждую
            среду мы, лягушки, официально собираемся, чтобы поддерживать мем, громко
            кричать и напоминать интернету, что календарь — не фикция.
          </p>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Мы не секта, мы — культ со строгим, но тёплым болотно-мемным укладом. Наши
            ценности: уважение к средам, громкий &quot;AAaaAaA&quot;, чистые лапки, глубокие
            лужи и бесконечный креатив в форматах картинок, видосов и стикеров.
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li className="flex gap-3">
              <span className="mt-1 text-lg">✅</span>
              <div>
                <p className="font-semibold">Каждая среда — праздник.</p>
                <p className="text-slate-400">
                  В этот день официально разрешено кричать в пространство и кидать мемы
                  коллегам в чат.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-lg">🌿</span>
              <div>
                <p className="font-semibold">Болото — как дом.</p>
                <p className="text-slate-400">
                  Уютная цифровая кочка, где всем лягушкам можно быть собой: громкими,
                  абсурдными и очень зелёными.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-lg">🌀</span>
              <div>
                <p className="font-semibold">Мем как способ медитации.</p>
                <p className="text-slate-400">
                  Пока мир горит дедлайнами, мы хотя бы на один день в неделю превращаем
                  стресс в кричащую лягушку.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-emerald-500/90 flex items-center justify-center text-2xl">
                  🐸
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-slate-100">Supreme Frog</p>
                  <p className="text-slate-400">Главный крикун</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-emerald-200 border border-emerald-400/40">
                Online
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200">
              «Наша миссия проста: каждую среду поднимать уровень счастья в интернете хотя
              бы на пару децибел за счёт коллективного &quot;AaAaAAAA&quot;».
            </p>
            <div className="flex gap-2 text-[0.65rem] text-slate-400 flex-wrap">
              <span className="rounded-full bg-slate-900/70 px-2 py-1 border border-slate-700/80">
                #wednesday
              </span>
              <span className="rounded-full bg-slate-900/70 px-2 py-1 border border-slate-700/80">
                #mydudes
              </span>
              <span className="rounded-full bg-slate-900/70 px-2 py-1 border border-slate-700/80">
                #болотныйбрендинг
              </span>
            </div>
          </div>

          <div className="card space-y-4">
            <h3 className="text-sm font-semibold text-slate-100">Правила болота</h3>
            <ol className="space-y-2 text-xs text-slate-300 list-decimal list-inside">
              <li>По средам кричим. В любой удобной для вас громкости.</li>
              <li>Не осуждаем чужие форматы мемов. Лягушки разные — мемы тоже.</li>
              <li>Уважительно относимся к жабам: они наши странные, но родные соседи.</li>
              <li>Не забываем увлажняться: вода, болото, осознанный отдых.</li>
            </ol>
            <div className="mt-2 rounded-2xl bg-slate-900/80 border border-sky-400/40 px-3 py-2 text-[0.7rem] text-sky-100">
              Примечание Совета: если у вас сегодня не среда — всё равно можете кричать.
              Мы никому не расскажем.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


