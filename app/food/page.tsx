import MediaBlock from "@/components/media-block";

export default function FoodPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold tracking-tight">Food</h1>
      <MediaBlock
        variant="feature"
        title="Today's special"
        text="The dish of the day at the main cafeteria, with its price."
      />
      <section className="space-y-6">
        <MediaBlock title="Main cafeteria" text="Hot meals, 8:00 to 17:00." />
        <MediaBlock title="Coffee corner" text="Drinks and pastries between lectures." />
        <MediaBlock title="Student offers" text="Discounts from restaurants near campus." />
      </section>
    </div>
  );
}
