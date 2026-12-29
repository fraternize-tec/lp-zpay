import ZpayLanding from "@/components/zpay-landing";
import { getFaqItems } from "@/lib/faq-data";
import { featureFlags } from "@/lib/feature-flags";

const SITE_URL = "https://fraternize.com.br";

export default function HomePage() {
  const showStonePartner = featureFlags.stonePartner;
  const faqItems = getFaqItems(showStonePartner);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Fraternize",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
        },
        description:
          "A Fraternize nasceu com a missão de proporcionar momentos fraternos por meio da tecnologia para eventos, criadora do sistema cashless Zpay.",
        sameAs: ["https://www.instagram.com/zpay.fraternize/"],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+55-61-99815-9083",
          contactType: "sales",
          areaServed: "BR",
          availableLanguage: ["Portuguese"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Zpay by Fraternize",
        inLanguage: "pt-BR",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "Zpay",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Android, iOS",
        url: SITE_URL,
        downloadUrl: [
          "https://play.google.com/store/apps/details?id=com.fraternize.zpay",
          "https://apps.apple.com/br/app/zpay/id6759451630",
        ],
        sameAs: [
          "https://play.google.com/store/apps/details?id=com.fraternize.zpay",
          "https://apps.apple.com/br/app/zpay/id6759451630",
        ],
        description:
          "Sistema cashless com leitura de QR Code para eventos, com gestão de vendas em tempo real, relatórios completos e operação simplificada.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <ZpayLanding showStonePartner={showStonePartner} />
    </>
  );
}
