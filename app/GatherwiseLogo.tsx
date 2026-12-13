import Link from "next/link";

// The homepage header's wordmark (app/index_v2/IndexOldPage.tsx, LOGO). Shared by the
// /features, /compare, /cookies and /docs headers so every page shows the
// same logo instead of a typeset "Gatherwise".
export const LOGO_SRC =
  "https://5e364458276059f98e6f71fb28ad5255.cdn.bubble.io/f1715799780276x587257126953273300/logo-no-background.png";

export default function GatherwiseLogo({
  className,
  width = 168,
}: {
  className?: string;
  width?: number;
}) {
  return (
    <Link href="/" className={className} style={{ display: "block", alignSelf: "center", flex: "none" }}>
      {/* plain img, like the homepage: the PNG is already sized for this */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={LOGO_SRC}
        alt="Gatherwise"
        width={1500}
        height={178}
        style={{ width, maxWidth: "40vw", height: "auto", display: "block" }}
      />
    </Link>
  );
}
