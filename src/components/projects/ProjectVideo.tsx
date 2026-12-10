"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { ProjectImage, ProjectVideo as Video } from "@/content/projects";
import { useLocale } from "@/i18n/LocaleProvider";

type Props = {
  video: Video;
  /** Cover shown until the visitor presses play (the project's main capture). */
  poster: ProjectImage;
  /** Project name, for the accessible labels. */
  title: string;
  /** Number of the stop on the route, printed on the frame. */
  number: string;
};

/**
 * Reusable demo player. Until the visitor presses play only the optimized cover image loads;
 * then the <video> mounts with native controls (fullscreen included) and starts. Videos are
 * silent screen recordings and never start on their own.
 */
export function ProjectVideo({ video, poster, title, number }: Props) {
  const { t, pick } = useLocale();
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  // Keyboard users land on the player's controls once it replaces the cover.
  useEffect(() => {
    if (started) ref.current?.focus();
  }, [started]);

  return (
    <figure className="relative">
      <div className="relative bg-yellow p-2 text-ink ring-2 ring-yellow md:p-3">
        {/* Frame header, like the passes elsewhere on the route */}
        <div className="meta flex items-center gap-3 px-1 pb-2 text-[0.68rem] md:pb-3">
          <span className="bg-ink px-1.5 py-0.5 text-yellow">P{number}</span>
          <span>{t.project.demo}</span>
          <span aria-hidden="true" className="h-px flex-1 border-t-2 border-dashed border-current opacity-40" />
          <span>{video.duration}</span>
        </div>

        <div className="relative overflow-hidden bg-ink" style={{ aspectRatio: `${video.width} / ${video.height}` }}>
          {started ? (
            <video
              ref={ref}
              className="absolute inset-0 size-full bg-ink object-contain"
              controls
              autoPlay
              muted
              playsInline
              preload="auto"
              aria-label={`${t.project.demo}: ${title}`}
            >
              {video.sources.map((source) => (
                <source key={source.src} src={source.src} type={source.type} />
              ))}
            </video>
          ) : (
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="group absolute inset-0 block size-full cursor-pointer text-left"
            >
              <Image
                src={poster.src}
                alt=""
                fill
                sizes="(min-width: 1680px) 1600px, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-expo)] motion-safe:group-hover:scale-[1.03]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-ink/35 transition-colors duration-500 group-hover:bg-ink/20" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="relative flex size-20 items-center justify-center rounded-full bg-yellow text-ink shadow-[0_0_0_10px_rgb(255_211_42/0.25)] transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-110 group-focus-visible:scale-110 md:size-28">
                  <Play className="ml-1 size-8 fill-current md:size-11" aria-hidden="true" />
                </span>
              </span>
              <span className="meta absolute bottom-3 left-3 bg-ink px-2 py-1 text-yellow md:bottom-5 md:left-5">
                ▶ {video.duration}
              </span>
              <span className="sr-only">
                {t.project.play}: {title} ({video.duration})
              </span>
            </button>
          )}
        </div>
        <span aria-hidden="true" className="stripes absolute -bottom-3 left-8 h-3 w-1/4" />
      </div>
      <figcaption className="mt-8 max-w-2xl text-[1.02rem] leading-relaxed text-muted">{pick(video.caption)}</figcaption>
    </figure>
  );
}
