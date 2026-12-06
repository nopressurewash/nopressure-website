import Button from "./Button";

const PROJECTS = {
  exposedAggregate: {
    imagePrefix: "exposed-aggregate-driveway",
    beforeAlt: "Exposed aggregate driveway before pressure cleaning, with dark surface grime outside a brick home.",
    afterAlt: "The same exposed aggregate driveway after pressure cleaning, with the lighter aggregate surface visible outside the brick home.",
    beforeWidth: 1536,
    afterWidth: 1536,
    height: 1536,
  },
  concrete: {
    imagePrefix: "driveway",
    beforeAlt: "Concrete driveway before pressure cleaning, with surface grime, cracks, cleaning equipment and hoses visible.",
    afterAlt: "The same concrete driveway after cleaning, photographed from further back; cracks, shadows and the darker front strip remain visible.",
    beforeWidth: 1228,
    afterWidth: 1229,
    height: 1536,
  },
};

export default function DrivewayPhotos({ showLink = true, project = "exposedAggregate" }: { showLink?: boolean; project?: keyof typeof PROJECTS }) {
  const photos = PROJECTS[project];
  return <div>
    <div className="grid grid-cols-2 gap-3 sm:gap-6">
      {(["before", "after"] as const).map((stage) => <figure key={stage} className="min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-np-black">
        <figcaption className="border-b border-white/10 px-3 py-3 text-sm font-semibold text-np-gold sm:px-5">{stage === "before" ? "Before cleaning" : "After cleaning"}</figcaption>
        <a href={`/images/${photos.imagePrefix}-${stage}.jpg`} target="_blank" rel="noopener noreferrer" aria-label={`Open original ${stage} cleaning photograph in a new tab`}>
          <picture>
            <source type="image/webp" srcSet={[480, 800, 1230].map((width) => `/images/${photos.imagePrefix}-${stage}-${width}.webp ${width}w`).join(", ")} sizes="(max-width: 640px) 46vw, (max-width: 1152px) 45vw, 540px" />
            <img src={`/images/${photos.imagePrefix}-${stage}.jpg`} alt={stage === "before" ? photos.beforeAlt : photos.afterAlt} width={stage === "before" ? photos.beforeWidth : photos.afterWidth} height={photos.height} loading="lazy" decoding="async" className="block h-auto w-full" />
          </picture>
        </a>
      </figure>)}
    </div>
    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/70">Our original job photographs, taken from different positions. Tap either photo for a closer look.</p>
    {showLink && <Button href="/gallery" variant="flat" className="mt-3">View the job photos</Button>}
  </div>;
}
