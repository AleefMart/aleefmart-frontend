const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://aleefshop.com"
).replace(/\/+$/, "");
const NO_INDEX = process.env.NEXT_PUBLIC_NOINDEX === "true";

export async function getServerSideProps({ res }) {
  const body = NO_INDEX
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\nDisallow: /checkout\nDisallow: /profile\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.write(body);
  res.end();
  return { props: {} };
}

export default function Robots() {
  return null;
}
