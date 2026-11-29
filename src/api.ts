import { dispatch, reject } from "./orders/dispatch.js";
import type { Order, Result } from "./orders/types.js";
import { CHANNEL_LABELS } from "./shared/channels.js";
import type { Channel } from "./shared/channels.js";

/** The channel this handler serves. */
const CHANNEL: Channel = "api";

/** Short description of the channel, handy when a request is traced. */
export const API_DESCRIPTION = CHANNEL_LABELS[CHANNEL];

/**
 * Entry point for orders that arrive through the REST API.
 *
 * An order is released only when it is ready and not on hold. Anything else is
 * turned away, and the caller gets a rejected result carrying the order id.
 *
 * @param order the order sent by the API client
 * @returns the dispatch outcome for that order
 */
export function apiDispatch(order: Order): Result {
  // Pull the two flags out once so the rest reads like a sentence.
  const { ready, hold } = order;

  // Held or not ready: stop here.
  if (hold || !ready) {
    return reject(order);
  } else {
    // Ready and free to go.
    return dispatch(order);
  }
}
