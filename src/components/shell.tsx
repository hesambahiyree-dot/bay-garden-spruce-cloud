import { Link } from "@tanstack/react-router";
import { BookOpen, Home, SquarePen, UserRound } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useApp, type ThemeMode } from "@/lib/store";

function applyTheme(theme: ThemeMode) {
  const dark =
    theme === "dark" ||
    (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

export function useThemeSync() {
  const theme = useApp((state) => state.theme);
  useEffect(() => {
    applyTheme(theme);
    if (theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [theme]);
}

export function useHydrated() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void Promise.resolve(useApp.persist.rehydrate()).then(() => setReady(true));
  }, []);
  return ready;
}

const NAV = [
  { to: "/", label: "خانه", icon: Home, exact: true },
  { to: "/practice", label: "تمرین", icon: SquarePen, exact: false },
  { to: "/notebook", label: "دفتر", icon: BookOpen, exact: false },
  { to: "/profile", label: "پروفایل", icon: UserRound, exact: false },
] as const;

export function Shell({ children, nav = true }: { children: ReactNode; nav?: boolean }) {
  useThemeSync();
  return (
    <div className="mx-auto min-h-dvh w-full max-w-lg bg-paper text-ink">
      {children}
      {nav ? (
        <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 mx-auto grid w-full max-w-lg grid-cols-4 border-t border-line bg-paper-2">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              className="nav-link flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-medium"
              activeProps={{ className: "active" }}
            >
              <item.icon className="size-5" />
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
