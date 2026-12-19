"use client";

import Image from "next/image";
import type { ProjectListItem } from "@/components/ProjectList";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

type PreviewItem = { src: string; alt: string; type?: "image" | "video" };

function AppStoreCarousel({ images }: { images: PreviewItem[] }) {
  return (
    <Carousel
      opts={{ align: "start", loop: false, dragFree: false }}
      className="w-full max-w-3xl"
    >
      <CarouselContent className="-ml-4">
        {images.map((item, index) => (
          <CarouselItem
            key={item.src}
            className="basis-[78%] pl-4 sm:basis-[52%] lg:basis-[42%]"
          >
            <div className="relative aspect-[1242/2688] w-full overflow-hidden rounded-[1.75rem]">
              {item.type === "video" ? (
                <video
                  src={item.src}
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls={false}
                />
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 52vw, 320px"
                  priority={index <= 1}
                  className="object-cover"
                  draggable={false}
                />
              )}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

function ImageCarousel({ images }: { images: PreviewItem[] }) {
  return (
    <Carousel
      opts={{ align: "start", loop: true, dragFree: false }}
      className="w-full max-w-3xl"
    >
      <CarouselContent className="-ml-4">
        {images.map((item, index) => (
          <CarouselItem key={item.src} className="basis-full pl-4">
            {item.type === "video" ? (
              <video
                src={item.src}
                className="h-auto max-h-[70vh] w-full rounded-lg object-contain"
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              <Image
                src={item.src}
                alt={item.alt}
                width={768}
                height={432}
                sizes="(max-width: 768px) 100vw, 768px"
                priority={index === 0}
                className="h-auto max-h-[70vh] w-full rounded-lg object-contain"
                draggable={false}
              />
            )}
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

function captionLabel(href: string) {
  if (href.startsWith("/")) return "Play it";
  try {
    const host = new URL(href).hostname.toLowerCase();
    if (host === "roblox.com" || host.endsWith(".roblox.com")) {
      return "Play it on Roblox";
    }
  } catch {
    // Keep default label for invalid URLs.
  }
  return "Check it out";
}

function ProjectCaptionLink({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("http://") || href.startsWith("https://");
  const text = href.startsWith("/")
    ? href.replace(/^\//, "")
    : href.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <p className="m-0">
      {label}{" "}
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="text-neutral-900/80 underline-offset-2 hover:underline"
      >
        {text}
      </a>
    </p>
  );
}

function ProjectPreviewMedia({ project }: { project: ProjectListItem }) {
  const images = project.previewImages ?? [];

  if (project.previewType === "carousel" && images.length > 0) {
    if (project.previewFrame === "wide") {
      return <ImageCarousel images={images} />;
    }
    return <AppStoreCarousel images={images} />;
  }

  if (project.previewType === "video") {
    return (
      <video
        key={project.id}
        src={project.previewSrc}
        className="h-auto max-h-[70vh] w-auto max-w-full rounded-lg"
        autoPlay
        muted
        loop
        playsInline
      />
    );
  }

  if (!project.previewSrc) return null;

  return (
    <Image
      src={project.previewSrc}
      alt={project.title}
      width={768}
      height={432}
      sizes="(max-width: 768px) 100vw, 768px"
      priority
      className="h-auto max-h-[70vh] w-auto max-w-full rounded-lg"
    />
  );
}

export default function ProjectPreview({
  project,
}: {
  project: ProjectListItem;
}) {
  return (
    <div className="flex w-full max-w-3xl flex-col items-stretch gap-3">
      <ProjectPreviewMedia project={project} />
      {(project.blurb || project.stack || project.href) && (
        <div className="flex w-full max-w-md flex-col items-start gap-1.5 self-start text-left text-xs leading-snug text-neutral-900/55">
          {project.blurb ? <p className="m-0">{project.blurb}</p> : null}
          {project.stack ? <p className="m-0">{project.stack}</p> : null}
          {project.href ? (
            <ProjectCaptionLink
              href={project.href}
              label={captionLabel(project.href)}
            />
          ) : null}
        </div>
      )}
    </div>
  );
}
