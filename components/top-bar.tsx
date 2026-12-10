import Link from "next/link";
import { Users } from "lucide-react";
import NavIcon from "@/components/nav-icon";

const POINTS = 120; // replace with real data later

export default function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-5 pb-3 pt-[calc(env(safe-area-inset-top)+0.75rem)]">
        <div className="flex items-center gap-2 rounded-full bg-ink py-1 pl-2.5 pr-4 text-paper">
          <NavIcon src="/icons/points.svg" className="size-7 text-bloom" />
          <span className="font-semibold">{POINTS} points</span>
        </div>

        <Link
          href="/community"
          className="flex items-center gap-2 rounded-full border-2 border-ink px-4 py-1.5 font-semibold transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <NavIcon src="/icons/community.svg" className="size-7" />
          Community
        </Link>
      </div>
    </header>
  );
}
