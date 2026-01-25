export async function generateMetadata({ params }) {
  const { id } = params;
  const resource = await getResourceById({ id });

  const title = resource.title + " | bandomega.com";
  const seoDescription =
    "Free resources database containing  ebooks, guides, and videos";

  return {
    title,
    description: seoDescription,
    other: {
      "og:title": title,
      "og:description": seoDescription,
      "og:image": resource.image,
      "twitter:title": title,
      "twitter:image": resource.image,
      "twitter:description": seoDescription,
    },
  };
}

export default function Page({ params, searchParams }) {}
