// Run with: npm test. The address where people pay for a reading: her Squarespace shop, a Stripe link or a Square link.
import assert from "node:assert/strict";
import { test } from "node:test";
import { samePlace, wrongWithPayLink } from "./lib/pay.mjs";

test("her shop, a Stripe link and a Square link are places to pay", () => {
  for (const address of [
    "https://holistic-kas.squarespace.com/services-store/p/basic-service-fhhya",
    "https://buy.stripe.com/cN25nr0iZ7bUa7meUY",
    "https://square.link/u/jUjglZiR",
    "https://square.link/u/jUjglZiR?src=sheet",
  ])
    assert.equal(wrongWithPayLink(address), "", address);
});

test("a link for trying out takes no money, and does not go on the website", () => {
  for (const address of ["https://buy.stripe.com/test_cN25nr0iZ7bUa7meUY", "https://sandbox.square.link/u/jUjglZiR"])
    assert.match(wrongWithPayLink(address), /only for trying out/, address);
});

test("any other address is stopped, also one that only looks right", () => {
  for (const address of [
    "",
    "http://buy.stripe.com/cN25nr0iZ7bUa7meUY",
    "https://buy.stripe.com/",
    "https://buy.stripe.com.x.example/cN25nr0iZ7bUa7meUY",
    "https://buy.stripe.com@x.example/cN25nr0iZ7bUa7meUY",
    "https://dashboard.stripe.com/payment-links/plink_1",
    "https://squareup.com/dashboard/",
    "https://square.link/",
    "https://someone-else.squarespace.com/services-store/p/basic-service-fhhya",
    "https://holistic-kas.squarespace.com/",
    "https://holistic-kas.squarespace.com/config/commerce",
  ])
    assert.match(wrongWithPayLink(address), /is no address where people can pay/, address || "nothing");
});

test("two addresses that differ only in what follows the question mark are the same place", () => {
  assert.ok(samePlace("https://square.link/u/jUjglZiR", "https://square.link/u/jUjglZiR?src=sheet"));
  assert.ok(!samePlace("https://square.link/u/jUjglZiR", "https://square.link/u/jUjglZiS"));
});
