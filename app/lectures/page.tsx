import MediaBlock from "@/components/media-block";

export default function LecturesPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold tracking-tight">Lectures</h1>
      <MediaBlock
        variant="feature"
        title="Next lecture"
        text="Course name, room and start time go here."
      />
      <section className="space-y-6">
        <MediaBlock title="Weekly timetable" text="Your classes from Sunday to Thursday." />
        <MediaBlock title="Lecture notes" text="Slides and recordings, sorted by course." />
        <MediaBlock title="Exam schedule" text="Dates, halls and what to bring." />
      </section>
    </div>
  );
}
