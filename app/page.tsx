import Link from "next/link";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const sections = [
  {
    href: "/lectures",
    title: "Lectures",
    description: "Weekly schedule by course, hall, and time.",
  },
  {
    href: "/sports",
    title: "Sports",
    description: "Facilities and opening hours.",
  },
  {
    href: "/food",
    title: "Food",
    description: "Restaurants, offers, and subscriptions.",
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          University Guide
        </h1>
        <p className="max-w-prose text-muted-foreground">
          Find what the university offers to make student life easier.
        </p>
      </section>
      <div className="grid gap-4 sm:grid-cols-3">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Card className="h-full transition-colors hover:bg-muted/50">
              <CardHeader>
                <CardTitle>{s.title}</CardTitle>
                <CardDescription>{s.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
