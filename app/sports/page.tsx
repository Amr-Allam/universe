import { facilities } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Sports</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {facilities.map((f) => (
          <Card key={f.id}>
            <CardHeader>
              <CardTitle>{f.name}</CardTitle>
              <CardDescription>{f.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-2 text-sm">
              <Badge variant="secondary">{f.hours}</Badge>
              <Badge variant="outline">{f.location}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
