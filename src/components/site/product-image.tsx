import { useState } from "react";

import { photoUrl, type Photo } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

export function ImagePlaceholder({
  compact = false,
  message = "Product photo coming soon.",
}: {
  compact?: boolean;
  message?: string;
}) {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-plate">
      <svg
        viewBox="0 0 400 300"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full stroke-steel opacity-20"
      >
        <path d="M24 48V24h24M352 24h24v24M376 252v24h-24M48 276H24v-24" strokeWidth="2" />
        <circle cx="200" cy="150" r="92" />
        <circle cx="200" cy="150" r="68" strokeDasharray="12 5 3 5" />
        <path d="M200 40v64M200 196v64M90 150h40M270 150h40" />
      </svg>
      {!compact && (
        <p className="relative bg-plate px-3 py-1 text-center text-sm font-medium text-foreground">
          {message}
        </p>
      )}
    </div>
  );
}

type Props = { photo: Photo | undefined; alt: string; priority?: boolean; className?: string };

export function ProductImage({ photo, alt, priority = false, className }: Props) {
  const [failedPhotoId, setFailedPhotoId] = useState<string | null>(null);

  if (!photo) return <ImagePlaceholder />;
  if (failedPhotoId === photo.id) {
    return <ImagePlaceholder message="Product photo unavailable." />;
  }

  return (
    <img
      src={photoUrl(photo)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("size-full bg-plate object-contain", className)}
      onError={() => setFailedPhotoId(photo.id)}
    />
  );
}
