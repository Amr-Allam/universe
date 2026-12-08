import MediaBlock from "@/components/media-block";

export default function ClubsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold tracking-tight">Clubs</h1>
      <section className="space-y-6">
        <MediaBlock
          image="/clubs/clubs-1.jpeg"
          title="Football pitch"
          text="Book a slot for you and your friends."
        />
        <MediaBlock
          image="/clubs/clubs-2.jpeg"
          title="Swimming pool"
          text="Open sessions and lane times."
        />
        <MediaBlock
          image="/clubs/clubs-3.jpeg"
          title="University teams"
          text="Trials, training days and match results."
        />
      </section>
    </div>
  );
}
