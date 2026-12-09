"use client";

import { useId, useState } from "react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  beforeSrcSet?: string;
  afterSrcSet?: string;
  sizes?: string;
  initialPosition?: number;
}

export default function BeforeAfterSlider({ beforeSrc, afterSrc, beforeAlt = "Driveway before cleaning", afterAlt = "The same driveway after cleaning", imageWidth = 1536, imageHeight = 1536, beforeSrcSet, afterSrcSet, sizes = "(max-width: 767px) 94vw, 1100px", initialPosition = 0 }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(Math.min(100, Math.max(0, initialPosition)));
  const helpId = useId();
  return <div className="job-comparison">
    <div className="job-comparison-frame" style={{ aspectRatio: "4 / 3" }}>
      <img src={afterSrc} srcSet={afterSrcSet} sizes={sizes} alt={afterAlt} width={imageWidth} height={imageHeight} loading="lazy" decoding="async" draggable={false} className="job-comparison-image" />
      <div className="job-comparison-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <img src={beforeSrc} srcSet={beforeSrcSet} sizes={sizes} alt={beforeAlt} width={imageWidth} height={imageHeight} loading="lazy" decoding="async" draggable={false} className="job-comparison-image" />
      </div>
      <span className="job-comparison-label job-comparison-label-before" style={{ opacity: position > 12 ? 1 : 0 }} aria-hidden="true">Before</span>
      <span className="job-comparison-label job-comparison-label-after" style={{ opacity: position < 88 ? 1 : 0 }} aria-hidden="true">After</span>
      <div className="job-comparison-divider" style={{ left: `${position}%` }} aria-hidden="true" />
      <span className="job-comparison-handle" style={{ left: `clamp(30px, ${position}%, calc(100% - 30px))` }} aria-hidden="true">Drag</span>
      <input type="range" min="0" max="100" step="1" value={position} onChange={(event) => setPosition(Number(event.target.value))} aria-label="Compare before and after cleaning" aria-describedby={helpId} aria-valuetext={position === 0 ? "After photo. Drag right to reveal before." : position === 100 ? "Before photo. Drag left to reveal after." : `${position}% of the before photo revealed`} className="job-comparison-range" />
    </div>
    <p id={helpId} className="job-comparison-help">Drag to reveal before cleaning. Use the arrow keys when the slider is focused.</p>
  </div>;
}
