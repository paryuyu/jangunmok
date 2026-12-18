import StartSection from "@/services/start";
import { business } from "@/services/content";
import { siteUrl } from "@/services/site";

// 검색엔진과 지도 서비스가 업체 정보를 읽을 수 있게 하는 구조화 데이터.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  url: siteUrl,
  telephone: business.phone,
  address: {
    "@type": "PostalAddress",
    addressCountry: "KR",
    addressRegion: "전북특별자치도",
    addressLocality: "순창군",
    streetAddress: "동계면 장군목길 538-11",
  },
  ...(business.hours && { openingHours: business.hours }),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <StartSection />
    </>
  );
}
