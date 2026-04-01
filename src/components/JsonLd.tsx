export function MarinaJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Marina",
    name: "Comox Valley Marina",
    description:
      "A private marina offering guest and permanent moorage in beautiful Comox, BC.",
    url: "https://comoxvalleymarina.com",
    telephone: "+12503392930",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1805 Beaufort Avenue",
      addressLocality: "Comox",
      addressRegion: "BC",
      postalCode: "V9M 1R9",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 49.6717,
      longitude: -124.9279,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "16:00",
      },
    ],
    image: "https://comoxvalleymarina.com/images/og-image.jpg",
    sameAs: ["https://comoxvalleymarina.com"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
