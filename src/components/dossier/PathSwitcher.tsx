/**
 * Switcher dei 3 percorsi — sempre visibile sulle landing.
 * Risponde a: “dove sono?” e “dove posso andare?”.
 */
export const pathRoutes = [
  {
    id: "preventivo",
    href: "/preventivo",
    short: "Online",
    label: "Preventivo online",
    hint: "24–48h",
  },
  {
    id: "remoto",
    href: "/progetto-remoto",
    short: "Remoto",
    label: "Progetto a distanza",
    hint: "Tutta Italia",
  },
  {
    id: "chiavi",
    href: "/chiavi-in-mano",
    short: "Roma",
    label: "Chiavi in mano",
    hint: "Sopralluogo",
  },
] as const;

export type PathRouteId = (typeof pathRoutes)[number]["id"];

type Props = {
  active: PathRouteId;
};

export function PathSwitcher({ active }: Props) {
  return (
    <nav
      aria-label="Scegli il percorso"
      className="grid grid-cols-3 gap-1 border border-stone-300 bg-stone-100 p-1"
    >
      {pathRoutes.map((route) => {
        const isActive = route.id === active;
        return (
          <a
            key={route.id}
            href={route.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-[48px] cursor-pointer flex-col items-center justify-center px-1 py-2 text-center transition ${
              isActive
                ? "bg-nrs-accent text-white"
                : "bg-white text-stone-700 hover:border-nrs-accent hover:text-nrs-accent"
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.1em]">
              {route.short}
            </span>
            <span
              className={`mt-0.5 text-[9px] uppercase tracking-[0.08em] ${
                isActive ? "text-white/85" : "text-stone-500"
              }`}
            >
              {route.hint}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
