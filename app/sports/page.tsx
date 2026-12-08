import MediaBlock from "@/components/media-block";

export default function SportsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold tracking-tight">Sports</h1>
      <MediaBlock
        variant="feature"
        title="Campus gym"
        text="Opening hours and how to sign up as a student."
      />
      <section className="space-y-6">
        <MediaBlock title="Football pitch" text="Book a slot for you and your friends." />
        <MediaBlock title="Swimming pool" text="Open sessions and lane times." />
        <MediaBlock title="University teams" text="Trials, training days and match results." />
      </section>
    </div>
  );
}
