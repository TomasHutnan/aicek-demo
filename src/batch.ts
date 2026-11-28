import { dispatch, reject } from "./orders/dispatch.js";
import type { Order, Result } from "./orders/types.js";
import { CHANNEL_LABELS } from "./shared/channels.js";
import type { Channel } from "./shared/channels.js";

/**
 * Which channel this job belongs to.
 * Typed against the shared union so a typo cannot compile.
 */
const SOURCE: Channel = "batch";

/** Name shown in the job log header. */
export const BATCH_DESCRIPTION: string = CHANNEL_LABELS[SOURCE];

/**
 * Entry point used by the nightly batch job to process one queued order.
 *
 * The job treats an order as blocked unless it is ready and not on hold.
 * Blocked orders are rejected so the next run can pick them up again;
 * everything else is dispatched straight away.
 *
 * @param item one order taken from the queue
 * @returns the outcome that the job writes back to the queue
 */
export function batchDispatch(item: Order): Result {
  // Computed up front so the decision has a name.
  const blocked = !(item.ready && !item.hold);

  if (blocked) {
    // Leave it for the next run.
    return reject(item);
  }

  // Safe to process.
  return dispatch(item);
}
