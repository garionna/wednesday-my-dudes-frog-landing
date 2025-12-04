import type { FC, ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export const Layout: FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen frog-gradient text-slate-50">
      <header className="sticky top-0 z-40 bg-slate-950/70 border-b border-emerald-400/20 backdrop-blur-xl">
        <div className="section-container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="h-9 w-9 rounded-2xl bg-emerald-400/90 flex items-center justify-center text-2xl animate-frog-bounce shadow-frog-soft">
                🐸
              </div>
              <div className="absolute -right-1 -bottom-1 h-3 w-3 rounded-full bg-frog-lime animate-ping" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-wide uppercase text-emerald-200">
                Wednesday Cult
              </p>
              <p className="text-xs text-slate-400">Официальный лягушачий портал</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-200">
            <a href="#about" className="hover:text-frog-lime transition-colors">
              О нас
            </a>
            <a href="#paws" className="hover:text-frog-lime transition-colors">
              Галерея лапок
            </a>
            <a href="#testimonials" className="hover:text-frog-lime transition-colors">
              Отзывы
            </a>
            <a href="#contacts" className="pill-link border-frog-green/60 text-frog-green">
              Вступить в культ
            </a>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-12 border-t border-slate-800/80 bg-slate-950/80">
        <div className="section-container py-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Wednesday Frog Council. Every Wednesday — наш.</p>
          <p className="flex items-center gap-1">
            Сделано с <span className="animate-frog-wiggle origin-bottom">🐸</span> для мемной вселенной.
          </p>
        </div>
      </footer>
    </div>
  );
};


