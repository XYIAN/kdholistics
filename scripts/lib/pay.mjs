/** The addresses the three services give out. Each is public and needs no key. */
const places = [
  /^https:\/\/holistic-kas\.squarespace\.com\/services-store\/p\/[\w-]+$/,
  /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/,
  /^https:\/\/square\.link\/u\/[\w-]+$/,
];
const onlyForTrying = /^https:\/\/(buy\.stripe\.com\/test_|sandbox\.square\.link\/)/;

const withoutQuery = (address) => address.split("?")[0];

/** What is wrong with an address where people pay, in words Kas can use. Empty when it is right. */
export function wrongWithPayLink(address) {
  if (onlyForTrying.test(address))
    return `${address} is only for trying out and takes no real money. Use the real payment link.`;
  if (places.some((place) => place.test(withoutQuery(address)))) return "";
  return `"${address}" is no address where people can pay. It has to be a product in her Squarespace shop (https://holistic-kas.squarespace.com/services-store/p/...), a Stripe payment link (https://buy.stripe.com/...) or a Square payment link (https://square.link/u/...).`;
}

/** Whether two addresses sell the same thing. */
export const samePlace = (one, other) => withoutQuery(one) === withoutQuery(other);
