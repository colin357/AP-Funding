// Meta pixel IDs. The root layout loads MAIN on every page; /meta-glasses also
// loads its own campaign pixel. Plain fbq("track", ...) sends an event to every
// pixel on the page, so always name the pixel with trackSingle.
export const MAIN_PIXEL_ID = "595328026290251";
export const META_GLASSES_PIXEL_ID = "720948125834211";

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
