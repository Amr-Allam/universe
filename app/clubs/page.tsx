import MediaBlock from "@/components/media-block";

export default function ClubsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold tracking-tight">Clubs</h1>
      <section className="space-y-6">
        <MediaBlock
          image="/clubs/clubs-1.jpeg"
          title="Awareness service charity club"
          text=""
        />
        <MediaBlock image="/clubs/clubs-2.jpeg" title="ActiveX" text="" />
        <MediaBlock image="/clubs/clubs-3.jpeg" title="MIU theatre" text="" />
      </section>
    </div>
  );
}
