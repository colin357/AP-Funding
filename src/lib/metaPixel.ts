// Meta pixel ID. The root layout loads it on every page. Always name the pixel
// with trackSingle so a campaign pixel added later doesn't double-count.
export const MAIN_PIXEL_ID = "595328026290251";

// Fire a Lead event only after the server confirms the lead was delivered to
// the CRM, so Meta's lead count matches the leads that actually come in.
export function trackLead(pixelId: string) {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  if (typeof fbq === "function") {
    fbq("trackSingle", pixelId, "Lead");
  }
}

// POST a lead and fire the pixel Lead event only if the server accepted it.
export async function submitLead(
  url: string,
  payload: unknown,
  pixelId: string = MAIN_PIXEL_ID
): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error(`Lead submission to ${url} failed with status ${res.status}`);
      return false;
    }
    trackLead(pixelId);
    return true;
  } catch (err) {
    console.error(`Lead submission to ${url} failed:`, err);
    return false;
  }
}
