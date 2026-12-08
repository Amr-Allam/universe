import MediaBlock from "@/components/media-block";

export default function LecturesPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold tracking-tight">Lectures</h1>
      <section className="space-y-6">
        <MediaBlock
          image="/lectures/lectures-1.jpeg"
          title="Ancient Egyptian history"
          text=""
        />
        <MediaBlock
          image="/lectures/lectures-2.jpeg"
          title="Reporting"
          text=""
        />
        <MediaBlock image="/lectures/lectures-3.jpeg" title="English" text="" />
      </section>
    </div>
  );
}
