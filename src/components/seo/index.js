import Head from "next/head";
import PropTypes from "prop-types";
import { useRouter } from "next/router";
import DynamicFavicon from "../favicon/DynamicFavicon";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://aleefshop.com"
).replace(/\/+$/, "");
export const NO_INDEX = process.env.NEXT_PUBLIC_NOINDEX === "true";
const DEFAULT_DESCRIPTION =
  "AleefShop - order groceries, food, pharmacy items and more online and get them delivered fast to your door.";

const SEO = ({
  title,
  description,
  keywords,
  image,
  businessName,
  configData,
}) => {
  const router = useRouter();
  const { asPath } = router;

  const siteName = businessName || "AleefShop";
  const metaDescription = description || DEFAULT_DESCRIPTION;
  const path = (asPath || "/").split(/[?#]/)[0];
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return (
    <>
      <DynamicFavicon configData={configData} />
      <Head>
        {/* General meta tags */}
        <title>{title ? `${title} | ${siteName}` : siteName}</title>
        <meta name="description" content={metaDescription} />
        {keywords && <meta name="keywords" content={keywords} />}
        <meta
          name="robots"
          content={NO_INDEX ? "noindex, nofollow" : "index, follow"}
        />
        <meta itemProp="name" content={title || siteName} />
        <meta itemProp="description" content={metaDescription} />
        {image && <meta itemProp="image" content={image} />}
        <meta property="og:type" content="website" />

        {/* Open Graph meta tags for Facebook */}
        <meta property="og:title" content={title || siteName} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={url} />
        <meta property="og:site_name" content={siteName} />
        {image && <meta property="og:image" content={image} />}

        {/* Twitter Card meta tags */}
        <meta name="twitter:title" content={title || siteName} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        {image && <meta name="twitter:image" content={image} />}

        <link rel="canonical" href={url} />
      </Head>
    </>
  );
};

SEO.propTypes = {
  title: PropTypes.string,
};

export default SEO;
