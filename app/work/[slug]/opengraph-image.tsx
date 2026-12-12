import { getProject, projects } from "@/content/projects";
import { imageDataUri, OgLogoCard, ogContentType, ogSize, renderOgImage } from "@/lib/og/render";

export const alt = "Project by The Barabari Collective";
export const size = ogSize;
export const contentType = ogContentType;

// Generate every preview image at build time.
export function generateStaticParams() {
  return projects.map((item) => ({ slug: item.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) return renderOgImage({ eyebrow: "SELECTED WORK", title: "The Barabari Collective" });

  return renderOgImage({
    eyebrow: `PROJECT • ${project.type.toUpperCase()}`,
    title: project.title,
    subtitle: project.summary,
    visual: project.logo ? <OgLogoCard src={imageDataUri(project.logo)} /> : undefined,
  });
}
