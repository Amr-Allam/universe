import Image from "next/image";

type Props = {
  title: string;
  text: string;
  /** Path in /public, e.g. "/images/gym.jpg". Leave out to show a placeholder. */
  image?: string;
  alt?: string;
  variant?: "feature" | "row";
};

function Media({ image, alt, className }: { image?: string; alt?: string; className: string }) {
  return (
    <div
      className={`relative overflow-hidden bg-wash ${
        image ? "" : "border-2 border-dashed border-bloom/60"
      } ${className}`}
    >
      {image ? (
        <Image
          src={image}
          alt={alt ?? ""}
          fill
          sizes="(min-width: 672px) 640px, 100vw"
          className="object-cover"
        />
      ) : (
        <span className="absolute inset-0 grid place-items-center text-sm text-ink/60">
          Add image
        </span>
      )}
    </div>
  );
}

export default function MediaBlock({ title, text, image, alt, variant = "row" }: Props) {
  if (variant === "feature") {
    return (
      <article>
        <Media image={image} alt={alt} className="aspect-[4/3] rounded-3xl" />
        <h2 className="mt-4 text-2xl font-bold leading-tight">{title}</h2>
        <p className="mt-1 max-w-prose leading-relaxed text-ink/80">{text}</p>
      </article>
    );
  }

  return (
    <article className="flex items-start gap-4">
      <Media image={image} alt={alt} className="size-28 shrink-0 rounded-2xl" />
      <div>
        <h3 className="text-lg font-bold leading-tight">{title}</h3>
        <p className="mt-1 leading-relaxed text-ink/80">{text}</p>
      </div>
    </article>
  );
}
