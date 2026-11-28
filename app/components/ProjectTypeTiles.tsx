import Image from "next/image";

export type ProjectTypeTile = {
  label: string;
  /** Only use a picture that really shows this kind of work. Without one, the tile is plain dark. */
  image?: string;
  alt?: string;
};

export default function ProjectTypeTiles({
  heading,
  tiles,
}: {
  heading: string;
  tiles: ProjectTypeTile[];
}) {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-24">
      <h2 className="font-heading text-2xl font-bold sm:text-3xl">{heading}</h2>
      <span className="mt-4 block h-1 w-12 bg-accent" aria-hidden="true" />

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {tiles.map((tile) => (
          <li
            key={tile.label}
            className="relative flex aspect-[4/5] items-end overflow-hidden bg-ink sm:aspect-[4/3]"
          >
            {tile.image ? (
              <>
                <Image
                  src={tile.image}
                  alt={tile.alt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 330px, 50vw"
                  className="object-cover"
                />
                <span
                  className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent"
                  aria-hidden="true"
                />
              </>
            ) : (
              <span className="absolute inset-3 border border-white/20" aria-hidden="true" />
            )}
            <div className="relative p-4 sm:p-6">
              <span className="block h-1 w-8 bg-accent" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-sm font-bold leading-snug text-white sm:text-lg">
                {tile.label}
              </h3>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
