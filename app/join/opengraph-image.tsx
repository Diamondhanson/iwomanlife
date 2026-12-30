import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Become an Intentional Woman. Join our free community.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PURPLE = "#4b246a";
const GOLD = "#fdc300";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/images/iwoman-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", height: 16, background: GOLD }} />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 80px 48px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" width={330} height={75} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 8,
                color: "#b88700",
                textTransform: "uppercase",
              }}
            >
              Membership is free
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 16,
                fontSize: 86,
                fontWeight: 800,
                lineHeight: 1.05,
                color: PURPLE,
                textTransform: "uppercase",
                letterSpacing: 2,
              }}
            >
              Become an Intentional Woman
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 24,
                fontSize: 32,
                lineHeight: 1.35,
                color: "#5d3f78",
                maxWidth: 980,
              }}
            >
              Join a growing community of women developing their Identity, Capability, Income and Leadership.
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                background: PURPLE,
                color: "#ffffff",
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                padding: "16px 32px",
                borderRadius: 6,
              }}
            >
              Join the community
            </div>
            <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: PURPLE }}>
              iwomanlife.com/join
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
