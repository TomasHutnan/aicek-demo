import { describe, expect, it } from "vitest";
import { batchDispatch } from "../src/batch.js";
import { makeOrder } from "./fixtures.js";

describe("batchDispatch", () => {
  it("dispatches a ready order", () => {
    expect(batchDispatch(makeOrder()).status).toBe("dispatched");
  });
});
