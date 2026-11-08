const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://aleefshop.com"
).replace(/\/+$/, "");

const PAGES = [
  ["", "daily", "1.0"],
  ["/home", "daily", "0.9"],
  ["/store", "daily", "0.8"],
  ["/all-brands", "weekly", "0.6"],
  ["/flash-sales", "daily", "0.6"],
  ["/campaigns", "weekly", "0.5"],
  ["/about-us", "monthly", "0.5"],
  ["/help-and-support", "monthly", "0.4"],
  ["/store-registration", "monthly", "0.4"],
  ["/deliveryman-registration", "monthly", "0.4"],
  ["/track-order", "monthly", "0.3"],
  ["/privacy-policy", "yearly", "0.2"],
  ["/terms-and-conditions", "yearly", "0.2"],
  ["/refund-policy", "yearly", "0.2"],
  ["/cancellation-policy", "yearly", "0.2"],
  ["/shipping-policy", "yearly", "0.2"],
];

export async function getServerSideProps({ res }) {
  const today = new Date().toISOString().split("T")[0];
  const urls = PAGES.map(
    ([path, freq, priority]) =>
      `  <url><loc>${SITE_URL}${path}</loc><lastmod>${today}</lastmod><changefreq>${freq}</changefreq><priority>${priority}</priority></url>`
  ).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.write(xml);
  res.end();
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
