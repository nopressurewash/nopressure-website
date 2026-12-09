"use client";

import { useRef, useState } from "react";
import Button from "./Button";
import Image from "next/image";
import BeforeAfterSlider from "./BeforeAfterSlider";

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

export default function DrivewayPhotos({ showLink = true, project = "exposedAggregate", appearance = "dark" }: { showLink?: boolean; project?: keyof typeof PROJECTS; appearance?: "dark" | "light" }) {
  const photos = PROJECTS[project];
  const [selected, setSelected] = useState<"before" | "after" | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);

  function enlarge(stage: "before" | "after") {
    setSelected(stage);
    viewer.current?.showModal();
  }

  return <div className={`driveway-photos${appearance === "light" ? " driveway-photos-light" : ""}`}>
    {appearance === "light" ? <>
      <BeforeAfterSlider beforeSrc={`/images/${photos.imagePrefix}-before.jpg`} afterSrc={`/images/${photos.imagePrefix}-after.jpg`} beforeAlt={photos.beforeAlt} afterAlt={photos.afterAlt} imageWidth={photos.afterWidth} imageHeight={photos.height} beforeSrcSet={[480, 800, 1230].map((width) => `/images/${photos.imagePrefix}-before-${width}.webp ${width}w`).join(", ")} afterSrcSet={[480, 800, 1230].map((width) => `/images/${photos.imagePrefix}-after-${width}.webp ${width}w`).join(", ")} />
      <div className="job-comparison-enlarge"><button type="button" className="home-text-button" aria-haspopup="dialog" onClick={() => enlarge("before")}>View full before photo</button><button type="button" className="home-text-button" aria-haspopup="dialog" onClick={() => enlarge("after")}>View full after photo</button></div>
    </> : <div className="grid grid-cols-2 gap-3 sm:gap-6">
      {(["before", "after"] as const).map((stage) => <figure key={stage} className="min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-np-black">
        <figcaption className="border-b border-white/10 px-3 py-3 text-sm font-semibold text-np-gold sm:px-5">{stage === "before" ? "Before cleaning" : "After cleaning"}</figcaption>
        <button type="button" className="block w-full cursor-zoom-in" aria-haspopup="dialog" aria-label={`Enlarge ${stage} cleaning photograph`} onClick={() => enlarge(stage)}>
          <picture>
            <source type="image/webp" srcSet={[480, 800, 1230].map((width) => `/images/${photos.imagePrefix}-${stage}-${width}.webp ${width}w`).join(", ")} sizes="(max-width: 640px) 46vw, (max-width: 1152px) 45vw, 540px" />
            <img src={`/images/${photos.imagePrefix}-${stage}.jpg`} alt={stage === "before" ? photos.beforeAlt : photos.afterAlt} width={stage === "before" ? photos.beforeWidth : photos.afterWidth} height={photos.height} loading="lazy" decoding="async" className="block h-auto w-full" />
          </picture>
        </button>
      </figure>)}
    </div>}
    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/70">Our original job photographs, taken from different positions, so the images won’t line up perfectly.{appearance === "dark" && " Tap either photo for a closer look."}</p>
    {showLink && <Button href="/gallery" variant="flat" className="mt-3">View the job photos</Button>}
    <dialog ref={viewer} className="job-photo-viewer" aria-label="Job photograph viewer" onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) viewer.current?.close(); }}>
      <div className="job-photo-viewer-content">
        <div className="job-photo-viewer-top"><p>{selected === "before" ? "Before cleaning" : "After cleaning"}</p><button type="button" onClick={() => viewer.current?.close()}>Close photo</button></div>
        {selected && <Image src={`/images/${photos.imagePrefix}-${selected}.jpg`} width={selected === "before" ? photos.beforeWidth : photos.afterWidth} height={photos.height} alt={selected === "before" ? photos.beforeAlt : photos.afterAlt} className="job-photo-full" />}
        <div className="job-photo-viewer-bottom"><div className="home-segment" role="group" aria-label="Choose photograph"><button type="button" aria-pressed={selected === "before"} onClick={() => setSelected("before")}>Before</button><button type="button" aria-pressed={selected === "after"} onClick={() => setSelected("after")}>After</button></div><p>Same driveway, photographed from different positions.</p></div>
      </div>
    </dialog>
  </div>;
}
