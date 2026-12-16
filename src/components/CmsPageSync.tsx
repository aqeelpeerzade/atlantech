"use client";

import { useEffect } from "react";

type CmsField = { label: string; value: string };
type CmsSection = { title: string; fields: CmsField[] };

const CMS_API = (process.env.NEXT_PUBLIC_CMS_API_URL ?? "http://localhost:4000").replace(/\/+$/, "");

function slugFromPath(pathname: string) {
  if (pathname === "/" || pathname === "") return "home";
  return pathname.split("/").filter(Boolean).join("/");
}

function mediaUrl(value: string) {
  if (value.startsWith("/uploads/")) return `${CMS_API}${value}`;
  return value;
}

export default function CmsPageSync() {
  useEffect(() => {
    const controller = new AbortController();
    const slug = slugFromPath(window.location.pathname);
    fetch(`${CMS_API}/api/public/pages/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
      cache: "no-store",
    })
      .then((response) => response.ok ? response.json() : null)
      .then((body) => {
        const raw = body?.page?.content;
        if (!raw) return;
        let data: { sections?: CmsSection[] };
        try { data = JSON.parse(raw); } catch { return; }
        if (!Array.isArray(data.sections)) return;

        const main = document.querySelector("main");
        if (!main) return;
        const domSections = Array.from(main.querySelectorAll(":scope > section"));

        data.sections.forEach((section, sectionIndex) => {
          const dom = domSections[sectionIndex];
          if (!dom) return;

          let headingIndex = 0;
          let textIndex = 0;
          let imageIndex = 0;
          let videoIndex = 0;

          for (const field of section.fields ?? []) {
            if (field.label === "H1" || field.label === "H2" || field.label === "H3") {
              const headings = dom.querySelectorAll(field.label.toLowerCase());
              const heading = headings[headingIndex] as HTMLElement | undefined;
              headingIndex++;
              if (heading && field.value) heading.textContent = field.value;
            } else if (field.label === "Text") {
              const paragraphs = dom.querySelectorAll("p");
              const paragraph = paragraphs[textIndex] as HTMLElement | undefined;
              textIndex++;
              if (paragraph && field.value) paragraph.textContent = field.value;
            } else if (field.label === "Image") {
              const images = dom.querySelectorAll("img");
              const image = images[imageIndex] as HTMLImageElement | undefined;
              imageIndex++;
              if (image && field.value) image.src = mediaUrl(field.value);
            } else if (field.label === "Image description") {
              const images = dom.querySelectorAll("img");
              const image = images[Math.max(0, imageIndex - 1)] as HTMLImageElement | undefined;
              if (image && field.value) image.alt = field.value;
            } else if (field.label === "Video") {
              const videos = dom.querySelectorAll("video");
              const video = videos[videoIndex] as HTMLVideoElement | undefined;
              videoIndex++;
              if (video && field.value) {
                video.src = mediaUrl(field.value);
                video.load();
              }
            }
          }
        });
      })
      .catch(() => undefined);

    return () => controller.abort();
  }, []);

  return null;
}
