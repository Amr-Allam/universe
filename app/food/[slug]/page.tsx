import Link from "next/link";
import { notFound } from "next/navigation";
import { restaurants } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const instant = false;

export function generateStaticParams() {
  return restaurants.map((r) => ({ slug: r.slug }));
}

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const restaurant = restaurants.find((r) => r.slug === slug);
  if (!restaurant) notFound();

  return (
    <div className="space-y-6">
      <Link
        href="/food"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        Back to Food
      </Link>

      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          {restaurant.name}
        </h1>
        <p className="text-muted-foreground">{restaurant.description}</p>
        <div className="flex flex-wrap gap-2 text-sm">
          <Badge variant="secondary">{restaurant.hours}</Badge>
          <Badge variant="outline">{restaurant.location}</Badge>
        </div>
      </div>

      <Tabs defaultValue="offers">
        <TabsList>
          <TabsTrigger value="offers">Offers</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
        </TabsList>

        <TabsContent value="offers" className="mt-4 grid gap-4 sm:grid-cols-2">
          {restaurant.offers.length === 0 && (
            <p className="text-muted-foreground">No offers right now.</p>
          )}
          {restaurant.offers.map((o) => (
            <Card key={o.id}>
              <CardHeader>
                <CardTitle>{o.title}</CardTitle>
                <CardDescription>{o.description}</CardDescription>
                <p className="pt-2 text-sm text-muted-foreground">
                  Valid until {o.validUntil}
                </p>
              </CardHeader>
            </Card>
          ))}
        </TabsContent>

        <TabsContent
          value="subscriptions"
          className="mt-4 grid gap-4 sm:grid-cols-2"
        >
          {restaurant.subscriptions.length === 0 && (
            <p className="text-muted-foreground">No subscriptions available.</p>
          )}
          {restaurant.subscriptions.map((s) => (
            <Card key={s.id}>
              <CardHeader>
                <CardTitle>{s.name}</CardTitle>
                <CardDescription>{s.description}</CardDescription>
                <p className="pt-2 font-medium">{s.price}</p>
              </CardHeader>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
