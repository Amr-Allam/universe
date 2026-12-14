import Link from "next/link";
import Image from "next/image";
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

        <Link href="/" aria-label="Home">
          <Image
            src="/logo.png"
            alt="UiVerse logo"
            width={120}
            height={120}
            preload
            className="h-16 w-auto"
          />
        </Link>

        <Link
          href="/community"
          className="flex w-fit items-center gap-2 justify-self-end rounded-full border-2 border-ink px-4 py-1.5 font-semibold transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <NavIcon src="/icons/community.svg" className="size-7" />
          Community
        </Link>
      </div>
    </header>
  );
}
