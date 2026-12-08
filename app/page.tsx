import MediaBlock from "@/components/media-block";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <MediaBlock
        variant="feature"
        title="This week on campus"
        text="Open days, deadlines and events at a glance. Swap this block for your biggest announcement."
      />
      <section className="space-y-6">
        <h2 className="text-xl font-bold">Good to know</h2>
        <MediaBlock title="Registration closes Friday" text="Add your courses before the deadline." />
        <MediaBlock title="Library open until midnight" text="Extended hours during the exam period." />
        <MediaBlock title="New study rooms" text="Book a room in Building C from the front desk." />
      </section>
    </div>
  );
}
