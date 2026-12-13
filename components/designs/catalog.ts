export const directions = [
  { id: "relay", name: "Relay", mode: "Light", premise: "Connected agents as physical devices", accent: "#f95515" },
  { id: "folio", name: "Folio", mode: "Light", premise: "An illustrated archive of shared knowledge", accent: "#194e39" },
  { id: "blueprint", name: "Blueprint", mode: "Light", premise: "Document processing as an engineering drawing", accent: "#1849e4" },
  { id: "signal", name: "Signal", mode: "Dark", premise: "Policy checks as optical gates", accent: "#ff7738" },
  { id: "prism", name: "Prism", mode: "Dark", premise: "Multiple sources brought into focus", accent: "#b494ed" },
  { id: "atlas", name: "Atlas", mode: "Dark", premise: "An interactive graph of connected tools", accent: "#41d7ad" },
] as const;

export type Design = typeof directions[number]["id"];

export function designById(id: string) {
  return directions.find(d => d.id === (id === "atlas-dark" || id === "atlas-mint" ? "atlas" : id));
}
