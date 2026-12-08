"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Home, User, Utensils, Trophy } from "lucide-react";

const tabs = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/lectures", label: "Lectures", Icon: GraduationCap },
  { href: "/food", label: "Food", Icon: Utensils },
  { href: "/sports", label: "Sports", Icon: Trophy },
  { href: "/profile", label: "Profile", Icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]"
    >
      <ul className="flex w-full max-w-md items-center rounded-full bg-ink p-1.5 shadow-[0_14px_32px_-8px_rgba(70,22,76,0.6)]">
        {tabs.map(({ href, label, Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-0.5 rounded-full py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper ${
                  active ? "bg-paper text-ink" : "text-paper/75 hover:text-paper"
                }`}
              >
                <Icon className="size-5" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
