import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profileData } from "@/lib/data";

// Social preview shown when the portfolio link is shared (LinkedIn, X, Slack...).
export const alt = `${profileData.name} · ${profileData.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
    const photo = await readFile(join(process.cwd(), "public", profileData.headshot));
    const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "64px 72px",
                    background: "linear-gradient(135deg, #09090b 0%, #18181b 60%, #2a0a0a 100%)",
                    color: "#fafafa",
                    fontFamily: "sans-serif",
                }}
            >
                <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
                    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                        <div style={{ display: "flex", background: "#dc2626", color: "#fff", padding: "6px 14px", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
                            CASE FILE #404
                        </div>
                        <div style={{ display: "flex", border: "2px solid #34d399", color: "#6ee7b7", padding: "4px 16px", borderRadius: 999, fontSize: 22 }}>
                            {profileData.availability} · {profileData.timezone}
                        </div>
                    </div>
                    <div style={{ display: "flex", fontSize: 84, fontWeight: 900, marginTop: 36, lineHeight: 1, letterSpacing: -2 }}>
                        {profileData.name}
                    </div>
                    <div style={{ display: "flex", fontSize: 36, color: "#f87171", marginTop: 20 }}>
                        {profileData.title} · {profileData.stack}
                    </div>
                    <div style={{ display: "flex", fontSize: 28, color: "#d4d4d8", marginTop: 32, lineHeight: 1.4 }}>
                        Builder of SiteProof, a paid Chrome extension for website QA, live on the Chrome Web Store.
                    </div>
                </div>
                <div style={{ display: "flex", background: "#fff", padding: 14, paddingBottom: 48, transform: "rotate(3deg)" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photoSrc} width={300} height={300} alt="" style={{ objectFit: "cover" }} />
                </div>
            </div>
        ),
        size
    );
}
