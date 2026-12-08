import MediaBlock from "@/components/media-block";

export default function FoodPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold tracking-tight">Food</h1>
      <section className="space-y-6">
        <MediaBlock
          image="/food/food-1.jpeg"
          title="Main cafeteria"
          text="Hot meals, 8:00 to 17:00."
        />
        <MediaBlock
          image="/food/food-2.jpeg"
          title="Coffee corner"
          text="Drinks and pastries between lectures."
        />
        <MediaBlock
          image="/food/food-3.jpeg"
          title="Student offers"
          text="Discounts from restaurants near campus."
        />
      </section>
    </div>
  );
}
