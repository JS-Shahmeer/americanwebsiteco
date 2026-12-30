/**
 * Accent palettes for the testing phase. Set `paletteSwitcher` to false (or
 * delete PaletteSwitcher from the layout) once a final palette is chosen,
 * then copy that palette's values into the @theme block in globals.css.
 */
export const paletteSwitcher = false;

export const palettes = [
  { id: "lime", name: "Electric Lime", color: "#c9f31d" },
  { id: "blue", name: "Cobalt Blue", color: "#4d7cff" },
  { id: "orange", name: "Sunset Orange", color: "#ff6a3d" },
  { id: "violet", name: "Ultra Violet", color: "#9b6bff" },
  { id: "mint", name: "Mint Green", color: "#2ee59d" },
  { id: "gold", name: "Signal Gold", color: "#f5c518" },
  { id: "red", name: "Patriot Red", color: "#ff3b4e" },
] as const;

export type PaletteId = (typeof palettes)[number]["id"];
export const paletteStorageKey = "awc-palette";

/** Runs before first paint so a saved palette shows without a flash. */
export const palettePrePaintScript = `try{var p=localStorage.getItem("${paletteStorageKey}");if(p&&p!=="lime"&&${JSON.stringify(
  palettes.map((p) => p.id),
)}.indexOf(p)>-1)document.documentElement.dataset.palette=p}catch(e){}`;
