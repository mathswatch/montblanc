import React, { useState } from "react";
import { Image } from "@/components/ui/image";

/**
 * BlurFillImage — displays a full image without stretching or hard letterboxing.
 *
 * The container adopts the image's *natural* aspect ratio on load (falling back
 * to `aspect` until measured), so a 9:16 portrait image renders in a 9:16 box —
 * never forced into a square/landscape frame. Two stacked layers of the same
 * source fill that box:
 *   1. Background: object-fit cover, scaled up, heavily blurred — fills the box
 *      so there is no empty letterbox area.
 *   2. Foreground: object-fit contain — the full image visible, undistorted,
 *      centered over the blurred backdrop.
 *
 * Any new image rendered through this component gets the same treatment.
 */
export default function BlurFillImage({
  src,
  alt = "",
  className = "",
  aspect = "4 / 3",
  fallback,
}) {
  const [ratio, setRatio] = useState(aspect);

  return (
    <div
      className={`relative overflow-hidden bg-muted ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <>
          <Image
            src={src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-110 blur-[20px]"
            fittingType="fill"
          />
          <div className="absolute inset-0 bg-foreground/15" />
          <Image
            src={src}
            alt={alt}
            className="absolute inset-0 h-full w-full"
            fittingType="fit"
            onLoad={(e) => {
              const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
              if (w && h) setRatio(`${w} / ${h}`);
            }}
          />
        </>
      ) : (
        fallback || (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/60">
            <span className="font-heading text-xl text-foreground/30">No image</span>
          </div>
        )
      )}
    </div>
  );
}