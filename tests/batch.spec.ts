import { describe, expect, it } from "vitest";
import { BATCH_DESCRIPTION, batchDispatch } from "../src/batch.js";
import { makeOrder } from "./fixtures.js";

describe("batchDispatch", () => {
  const cases = [
    { name: "a ready order", overrides: {}, expected: "dispatched" },
    { name: "an order that is not ready", overrides: { ready: false }, expected: "rejected" },
    { name: "an order on hold", overrides: { hold: true }, expected: "rejected" },
    { name: "an order on hold that is not ready", overrides: { ready: false, hold: true }, expected: "rejected" },
  ] as const;

  for (const { name, overrides, expected } of cases) {
    it(`handles ${name}`, () => {
      expect(batchDispatch(makeOrder(overrides)).status).toBe(expected);
    });
  }

  it("keeps the order id in the result", () => {
    expect(batchDispatch(makeOrder({ id: "q-7" })).orderId).toBe("q-7");
  });

  it("describes its channel", () => {
    expect(BATCH_DESCRIPTION).toBe("nightly batch job");
  });
});
