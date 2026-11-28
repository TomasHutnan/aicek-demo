import { describe, expect, it } from "vitest";
import { API_DESCRIPTION, apiDispatch } from "../src/api.js";
import { makeOrder } from "./fixtures.js";

describe("apiDispatch", () => {
  describe("orders that may leave the warehouse", () => {
    it("dispatches a ready order", () => {
      const outcome = apiDispatch(makeOrder());
      expect(outcome.status).toBe("dispatched");
    });
    it("keeps the order id in the result", () => {
      const outcome = apiDispatch(makeOrder({ id: "o-42" }));
      expect(outcome.orderId).toBe("o-42");
    });
  });

  describe("orders that must be turned away", () => {
    it("rejects an order that is not ready", () => {
      const outcome = apiDispatch(makeOrder({ ready: false }));
      expect(outcome.status).toBe("rejected");
    });
    it("rejects an order on hold", () => {
      const outcome = apiDispatch(makeOrder({ hold: true }));
      expect(outcome.status).toBe("rejected");
    });
    it("rejects an order that is on hold and not ready", () => {
      const outcome = apiDispatch(makeOrder({ ready: false, hold: true }));
      expect(outcome.status).toBe("rejected");
    });
  });

  it("describes its channel", () => {
    expect(API_DESCRIPTION).toBe("REST API");
  });
});
