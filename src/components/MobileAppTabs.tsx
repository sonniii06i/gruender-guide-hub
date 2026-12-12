import { Link, useLocation } from "react-router-dom";
import {
  ChatCircleDots,
  GraduationCap,
  House,
  SquaresFour,
  UserCircle,
} from "@/components/icons/phosphor";
import { hapticSelection } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/**
 * Fokus-Routen blenden das schwebende Dock auf Smartphones aus (wie Revolut, Duolingo, Studyflix),
 * damit primäre Bottom-Aktionen (Lektion erledigt, Felix-Eingabe, Quiz-Antwort)
 * überlappungsfrei an `bottom-0 + safe-area-inset-bottom` liegen.
 */
export function isMobileFocusRoute(pathname: string): boolean {
  if (pathname.startsWith("/playbook/")) return true;
  if (pathname === "/felix") return true;
  if (pathname.startsWith("/quiz/") && pathname !== "/quiz") return true;
  return false;
}

/**
 * Schwebendes iOS-Dock (Revolut × Apple-HIG-Floating-Pill):
 * - 5 Hauptziele: Start, Kurse, Tools, Felix und ganz rechts Konto (Account & Einstellungen)
 * - Hochwertige Phosphor-Icons (fill im aktiven Tab, regular im Ruhezustand)
 * - 44×44-px-Trefferflächen, Taptic-Haptik und Safe-Area-Abstand
 */
export function MobileAppTabs() {
  const { pathname, search } = useLocation();

  if (isMobileFocusRoute(pathname)) return null;

  const isToolsView =
    (pathname === "/dashboard" && (search.includes("view=tools") || search.includes("view=themen"))) ||
    pathname.startsWith("/cockpit/") ||
    pathname.startsWith("/wizard/") ||
    pathname.startsWith("/anbieter");
  const isKurseView =
    pathname === "/playbooks" ||
    pathname.startsWith("/playbook") ||
    (pathname === "/dashboard" && search.includes("view=meine"));
  const isFelixView = pathname.startsWith("/felix");
  const isAccountView =
    pathname.startsWith("/profile") ||
    pathname.startsWith("/support") ||
    pathname.startsWith("/faq") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/quiz") ||
    pathname.startsWith("/gruender-events") ||
    pathname.startsWith("/gruender-chancen") ||
    pathname.startsWith("/community");
  const isStartView = pathname === "/dashboard" && !isToolsView && !isKurseView;

  const tabs = [
    { to: "/dashboard", label: "Start", icon: House, active: isStartView },
    { to: "/playbooks", label: "Kurse", icon: GraduationCap, active: isKurseView },
    { to: "/dashboard?view=tools", label: "Tools", icon: SquaresFour, active: isToolsView },
    { to: "/felix", label: "Felix", icon: ChatCircleDots, active: isFelixView },
    { to: "/profile", label: "Konto", icon: UserCircle, active: isAccountView },
  ] as const;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 md:hidden"
      style={{ paddingBottom: "calc(10px + env(safe-area-inset-bottom, 0px))" }}
    >
      <nav
        aria-label="App-Navigation"
        className="pointer-events-auto w-full max-w-[420px] rounded-[26px] border border-primary/[0.09] bg-white/92 p-1.5 shadow-[0_12px_32px_-6px_rgba(18,43,100,0.18),0_2px_8px_-2px_rgba(18,43,100,0.08)] backdrop-blur-2xl"
      >
        <ul className="grid grid-cols-5 gap-0.5">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <li key={t.label}>
                <Link
                  to={t.to}
                  onClick={() => hapticSelection()}
                  aria-current={t.active ? "page" : undefined}
                  className={cn(
                    "flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-[20px] px-1 py-1 text-[10.5px] transition-[transform,background-color,color] duration-150 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    t.active
                      ? "bg-primary/[0.09] font-bold text-primary"
                      : "font-medium text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon
                    size={21}
                    weight={t.active ? "fill" : "regular"}
                    aria-hidden="true"
                  />
                  <span className="leading-none tracking-[-0.01em]">{t.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
