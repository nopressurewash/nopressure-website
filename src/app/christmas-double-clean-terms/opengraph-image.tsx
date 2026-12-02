import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { isChristmasClosed } from "@/lib/christmas-promotion";

export const dynamic = "force-dynamic";
export const alt = "No Pressure Christmas Double-Clean Deal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/brand/hero-wordmark-web.png"));
  const closed = isChristmasClosed(Date.now());
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 70px", color: "white", background: "#000", borderBottom: "10px solid #6F2BFF", fontFamily: "sans-serif" }}>
      {/* The same official wordmark as the website; embedded to avoid a network dependency. */}
      <img src={`data:image/png;base64,${logo.toString("base64")}`} width="420" height="69" alt="No Pressure Exterior Specialists" style={{ objectFit: "contain", marginBottom: 28 }} />
      <div style={{ display: "flex", fontSize: 53, fontWeight: 700 }}>Christmas Double-Clean Deal</div>
      <div style={{ display: "flex", fontSize: 38, color: "#D4AF37", marginTop: 18, fontWeight: 700 }}>{closed ? "This promotion has ended." : "50% OFF YOUR SECOND CLEAN"}</div>
      <div style={{ display: "flex", fontSize: 27, marginTop: 20 }}>{closed ? "Existing customer terms remain available." : "First clean from $169 single / $249 double AUD"}</div>
      <div style={{ display: "flex", fontSize: 23, color: "#CFCFCF", marginTop: 18 }}>{closed ? "Existing customers: book the second within six months of the first." : "Book the second within six months of your first clean."}</div>
      <div style={{ display: "flex", fontSize: 22, color: "#CFCFCF", marginTop: 12 }}>{closed ? "nopressure.au · Gold Coast" : "Second appointment can be later by agreement. Pay separately."}</div>
      {!closed && <div style={{ display: "flex", fontSize: 18, color: "#CFCFCF", marginTop: 12 }}>Half the agreed first-clean driveway price. First 25 paid bookings.</div>}
      {!closed && <div style={{ display: "flex", fontSize: 18, color: "#CFCFCF", marginTop: 8 }}>Closes 22 Dec 2026 or earlier if filled. Size, eligibility and terms apply.</div>}
    </div>,
    size,
  );
}
