"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User } from "lucide-react";
import NavIcon from "@/components/nav-icon";
import { useState } from "react";
import RocketHomeIcon from "@/components/rocket-home-icon";

const tabs = [
  { href: "/lectures", label: "Lectures", icon: "/icons/lectures.svg" },
  { href: "/food", label: "Food", icon: "/icons/food.svg" },
  { href: "/", label: "Home", icon: "/icons/home.svg" },
  { href: "/clubs", label: "Clubs", icon: "/icons/clubs.svg" },
  { href: "/profile", label: "Profile", icon: "/icons/profile.svg" },
];
export default function BottomNav() {
  const pathname = usePathname();
  const [homeBurst, setHomeBurst] = useState(0);
  const activeIndex = tabs.findIndex(({ href }) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href),
  );

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]"
    >
      <ul className="relative flex w-full max-w-md items-center rounded-full bg-ink p-1.5 shadow-[0_14px_32px_-8px_rgba(70,22,76,0.6)]">
        {/* Sliding pill: glides to the active tab with a slight overshoot */}
        <span
          aria-hidden
          className={`absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/5)] rounded-full bg-paper transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none ${
            activeIndex === -1 ? "opacity-0" : "opacity-100"
          }`}
          style={{
            transform: `translateX(${Math.max(activeIndex, 0) * 100}%)`,
          }}
        />

        {tabs.map(({ href, label, icon }, i) => {
          const active = i === activeIndex;
          return (
            <li key={href} className="relative z-10 flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={
                  href === "/" ? () => setHomeBurst((n) => n + 1) : undefined
                }
                className={`flex flex-col items-center gap-0.5 rounded-full py-1.5 text-xs font-medium transition-[color,transform] duration-200 active:scale-90 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper ${
                  active ? "text-ink" : "text-paper/75 hover:text-paper"
                }`}
              >
                <span
                  className={`grid size-7 place-items-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none ${
                    active ? "-translate-y-px scale-110" : ""
                  }`}
                >
                  {href === "/" ? (
                    <RocketHomeIcon trigger={homeBurst} className="size-8" />
                  ) : (
                    <NavIcon
                      src={icon}
                      className={href === "/profile" ? "size-7" : "size-8"}
                    />
                  )}
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
