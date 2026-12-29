import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { business } from "@/services/content";

// 카카오톡 등에 링크를 공유할 때 보이는 미리보기 이미지.
// 실제 사진이 생기면 이 파일 대신 app/opengraph-image.jpg를 두면 된다.
export const alt = "장구목 휴게실 · 매점과 묵·장·꽃차·자연요리 체험";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const walgongBold = await readFile(
  join(process.cwd(), "public/fonts/HSHwalgongGulim-Bold.otf"),
);

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#faf7f0",
        color: "#282521",
        borderBottom: "24px solid #ff7700",
      }}
    >
      <div style={{ fontSize: 32, color: "#ff7700" }}>
        휴게실 · 매점 · 체험장
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 112 }}>{business.name}</div>
        <div style={{ fontSize: 40 }}>
          묵 · 장 만들기 · 꽃차 · 자연요리 체험
        </div>
      </div>
      <div style={{ fontSize: 28, color: "#665f57" }}>{business.address}</div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "HSHwalgong", data: walgongBold, style: "normal", weight: 700 },
      ],
    },
  );
}
