import type { Metadata } from "next";
import localFont from "next/font/local";
import SiteNavigation from "@/services/siteNavigation";
import SiteFooter from "@/services/siteFooter";
import { siteUrl } from "@/services/site";
import "./globals.css";

const walgong = localFont({
  src: [
    { path: "../public/fonts/HSHwalgongGulim-Light.otf", weight: "300" },
    { path: "../public/fonts/HSHwalgongGulim-SemiLight.otf", weight: "350" },
    { path: "../public/fonts/HSHwalgongGulim-Regular.otf", weight: "400" },
    { path: "../public/fonts/HSHwalgongGulim-Medium.otf", weight: "500" },
    { path: "../public/fonts/HSHwalgongGulim-Bold.otf", weight: "700" },
  ],
  variable: "--font-hshwalgong",
  display: "swap",
});

const description =
  "전북 순창군 동계면에 있는 장구목 휴게실입니다. 매점 상품과 묵·장·꽃차·자연요리 체험 프로그램을 안내합니다.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "장구목 휴게실",
    template: "%s | 장구목 휴게실",
  },
  description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "장구목 휴게실",
    title: "장구목 휴게실",
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${walgong.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SiteNavigation />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
