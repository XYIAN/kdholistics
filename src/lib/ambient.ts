import type { AmbientLayer } from "@/content/ambient";

/** The layer of a page, whether its address was written with a "/" at the end or without. */
export const layerOf = (path: string | null, own: Record<string, AmbientLayer>, usual: AmbientLayer): AmbientLayer =>
  own[path?.replace(/(.)\/$/, "$1") ?? ""] ?? usual;
