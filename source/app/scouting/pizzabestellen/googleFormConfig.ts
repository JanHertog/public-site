/**
 * Vul hier de gegevens van je Google Formulier in.
 *
 * Hoe vind je deze waarden?
 * 1. Open je Google Formulier -> klik op "Delen" / "Voorbeeld" (oog-icoon).
 * 2. De URL eindigt op `/viewform` -> vervang dat door `/formResponse`.
 * 3. Open in de voorbeeldweergave DevTools (F12) -> Elements/Inspecteren
 *    of kies in het menu "Vooraf ingevulde link ophalen" om alle `entry.123456`
 *    nummers te zien.
 */
export const GOOGLE_FORM_CONFIG = {
  actionUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSeTImOaL7hZ4c8nD7-5ZXe5w44E7IsYWdRRaNyMC7dSFSSOxA/formResponse",
  fields: {
    /** Vraag 1 (Kort antwoord): Naam */
    name: "entry.1450503998",
    /** Vraag 2 (Selectievakjes): Ingrediënten */
    ingredients: "entry.2143077148",
    /** Vraag 3 (Kort antwoord): Extra kaas lagen */
    extraCheeseLayers: "entry.702168949",
    /** Vraag 4 (Kort antwoord): Volledige bestelling */
    summary: "entry.1333757976",
  },
} as const;

export function isGoogleFormConfigured(): boolean {
  const { actionUrl, fields } = GOOGLE_FORM_CONFIG;
  return (
    actionUrl.startsWith("https://docs.google.com/forms/") &&
    actionUrl.endsWith("/formResponse") &&
    !actionUrl.includes("PLAK_HIER") &&
    !Object.values(fields).some((id) => id.startsWith("entry.000000"))
  );
}
