import { getService, serviceCategories, services } from "@/content/services";
import { OgIconTile, ogContentType, ogSize, renderOgImage } from "@/lib/og/render";
import { ServiceIcon } from "@/components/ServiceIcon";

export const alt = "Service by The Barabari Collective";
export const size = ogSize;
export const contentType = ogContentType;

// Generate every preview image at build time.
export function generateStaticParams() {
  return services.map((item) => ({ slug: item.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  if (!service) return renderOgImage({ eyebrow: "OUR SERVICES", title: "The Barabari Collective" });

  return renderOgImage({
    eyebrow: `SERVICE • ${serviceCategories[service.category].toUpperCase()}`,
    title: service.title,
    subtitle: service.summary,
    visual: (
      <OgIconTile>
        <div style={{ display: "flex", color: "#141b45" }}>
          <ServiceIcon slug={service.slug} size={150} color="#141b45" />
        </div>
      </OgIconTile>
    ),
  });
}
