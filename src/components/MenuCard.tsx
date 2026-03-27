import Image from "next/image";

type Props = {
  name: string;
  description: string;
  image?: string;
  imageAlt?: string;
  price?: string;
  className?: string;
};

export function MenuCard({
  name,
  description,
  image,
  imageAlt,
  price,
  className = "",
}: Props) {
  return (
    <article
      className={`overflow-hidden rounded-2xl bg-white shadow-md shadow-black/5 ring-1 ring-black/5 transition hover:shadow-lg ${className}`}
    >
      <div className="relative aspect-[4/3] w-full bg-muted/20">
        {image ? (
          <Image
            src={image}
            alt={imageAlt ?? name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-accent/30 to-brand/20 font-display text-4xl font-bold text-brand/40">
            {name.slice(0, 1)}
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-ink">{name}</h3>
          {price ? (
            <span className="shrink-0 rounded-lg bg-cream px-2 py-0.5 text-sm font-bold text-brand">
              {price}
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </article>
  );
}
