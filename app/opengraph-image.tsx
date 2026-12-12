import { site } from "@/lib/site";
import { imageDataUri, OgIconTile, ogContentType, ogSize, renderOgImage } from "@/lib/og/render";

export const alt = site.title;
export const size = ogSize;
export const contentType = ogContentType;

const mark = imageDataUri(site.logoMark);

export default function Image() {
  return renderOgImage({
    eyebrow: "TECH SERVICES & CO-DEVELOPMENT STUDIO",
    title: "Engineering Systems Built to Last",
    subtitle: "Your long-term engineering partner for software, AI/ML, web, mobile and cloud.",
    visual: (
      <OgIconTile>
        <img src={mark} width={150} height={167} alt="" />
      </OgIconTile>
    ),
  });
}
