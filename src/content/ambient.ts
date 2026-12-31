// What lies behind the words of each page: a quiet layer of light. How to choose one: docs/how-to/background.md.
// How strong it is: --ambient-light and --ambient-specks in src/styles/base/_tokens.scss.

/** The layers there are. How each is drawn: src/styles/components/_ambient.scss. */
export const ambientLayers = {
  light: "Slow, warm light with a few specks in it",
  mist: "Two wide, soft bands that pass each other",
  stars: "Small points of light in two depths, drifting slowly",
  still: "The warm light, standing still",
  none: "Only the color of the page",
};

export type AmbientLayer = keyof typeof ambientLayers;

/** The layer of every page that has none of its own. */
export const everyPage: AmbientLayer = "light";

/** Pages with a layer of their own: the address, as in the browser after holistickas.com, and the layer. */
export const onePage: Record<string, AmbientLayer> = {
  "/links": "stars",
};
