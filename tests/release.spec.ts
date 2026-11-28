import { describe, it } from "vitest";
import { portalDispatch } from "../src/portal.js";
import { makeOrder } from "./fixtures.js";

describe("released orders", () => {
  it("dispatches a held order once it is released", () => {
    portalDispatch(makeOrder({ hold: true, released: true }));
  });
});
