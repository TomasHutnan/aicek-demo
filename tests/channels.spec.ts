import { describe, expect, it } from "vitest";
import { CHANNEL_CONTRACT_VERSION, CHANNEL_LABELS, OUTCOME_LABELS } from "../src/shared/channels.js";

describe("channel metadata", () => {
  it("labels every channel", () => {
    expect(Object.keys(CHANNEL_LABELS).sort()).toEqual(["api", "batch"]);
  });
  it("labels both outcomes", () => {
    expect(Object.keys(OUTCOME_LABELS).sort()).toEqual(["dispatched", "rejected"]);
  });
  it("starts at contract version 1", () => {
    expect(CHANNEL_CONTRACT_VERSION).toBe(1);
  });
});
