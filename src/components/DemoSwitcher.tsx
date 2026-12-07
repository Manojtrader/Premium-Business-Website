import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, X, ArrowUpRight, Home } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DEMO_SITES } from '../data/assets';

export function DemoSwitcher() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (pathname === '/') return null;

  const current = DEMO_SITES.find((s) => s.route === pathname);

  return (
    <>
      <div className="fixed bottom-4 left-4 z-50">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Switch portfolio website demo"
          className="flex items-center gap-2.5 h-9 px-3.5 rounded-md bg-neutral-950/90 text-neutral-100 border border-white/15 shadow-lg backdrop-blur-md text-xs font-medium hover:bg-neutral-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 whitespace-nowrap"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-neutral-300" />
          <span>Portfolio Demos</span>
          {current && (
            <>
              <span className="text-neutral-500" aria-hidden="true">·</span>
              <span className="text-neutral-300">{current.brand}</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-label="Portfolio Demo Switcher"
              className="fixed bottom-16 left-4 right-4 sm:right-auto sm:w-[420px] z-50 rounded-xl bg-neutral-950 text-neutral-100 border border-white/15 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-300">
                  <span>Atelier V Showcase</span>
                  <span className="text-neutral-600" aria-hidden="true">/</span>
                  <span className="text-neutral-400">5 Independent Demos</span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close demo switcher"
                  className="p-1.5 rounded-md text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-2 space-y-1 max-h-[65vh] overflow-y-auto">
                <Link
                  to="/"
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-neutral-200 hover:bg-white/8 transition-colors"
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <Home className="w-4 h-4 text-neutral-400" />
                    Central Agency Showcase
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-500" />
                </Link>

                <div className="h-px bg-white/10 my-1" />

                {DEMO_SITES.map((site) => {
                  const active = pathname === site.route;
                  return (
                    <Link
                      key={site.id}
                      to={site.route}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                        active
                          ? 'bg-white/12 text-white'
                          : 'text-neutral-300 hover:bg-white/8 hover:text-white'
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold tracking-wide">{site.brand}</span>
                          <span className="text-[11px] text-neutral-400 truncate">{site.sector}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {site.palette.map((hex) => (
                          <span
                            key={hex}
                            className="w-2.5 h-2.5 rounded-full border border-white/20"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
