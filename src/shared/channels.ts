/**
 * Channel metadata shared by the entry points that were added next to the portal.
 *
 * Nothing in here decides anything: it only names the channels and the outcome labels,
 * so that reports and audit lines spell them the same way everywhere.
 */

/** The non-portal channels an order can arrive through. */
export type Channel = "api" | "batch";

/** Human-readable label for each channel, used in audit output. */
export const CHANNEL_LABELS: Readonly<Record<Channel, string>> = {
  api: "REST API",
  batch: "nightly batch job",
};

/** Outcome labels, kept in one place so wording does not drift between channels. */
export const OUTCOME_LABELS = {
  dispatched: "order released to the warehouse",
  rejected: "order held back",
} as const;

/** Alias used by channel handlers that want to say what they return, not how it is built. */
export type ChannelOutcome = keyof typeof OUTCOME_LABELS;

/** Version of the channel contract; bump when the labels above change meaning. */
export const CHANNEL_CONTRACT_VERSION = 1;
