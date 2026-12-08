import MediaBlock from "@/components/media-block";

export default function FoodPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-extrabold tracking-tight">Food</h1>
      <section className="space-y-6">
        <MediaBlock image="/food/food-1.jpeg" title="Cinnabon" text="" />
        <MediaBlock
          image="/food/food-2.jpeg"
          title="Batates & Zalabya"
          text=""
        />
        <MediaBlock
          image="/food/food-3.jpeg"
          title="TBS The Bakery Shop"
          text=""
        />
      </section>
    </div>
  );
}
