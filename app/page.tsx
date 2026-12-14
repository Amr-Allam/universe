import MediaBlock from "@/components/media-block";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <MediaBlock
        image="/home/home-1.jpeg"
        variant="feature"
        title="This week on campus"
        text="Open days, deadlines and events at a glance. Swap this block for your biggest announcement."
      />
      <MediaBlock
        image="/home/home-2.jpeg"
        variant="feature"
        title="This week on campus"
        text="Open days, deadlines and events at a glance. Swap this block for your biggest announcement."
      />
      <MediaBlock
        image="/home/home-3.jpeg"
        variant="feature"
        title="This week on campus"
        text="Open days, deadlines and events at a glance. Swap this block for your biggest announcement."
      />
      <MediaBlock
        image="/home/home-4.jpeg"
        variant="feature"
        title="This week on campus"
        text="Open days, deadlines and events at a glance. Swap this block for your biggest announcement."
      />
    </div>
  );
}
