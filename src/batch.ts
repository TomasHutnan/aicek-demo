import { dispatch, reject } from "./orders/dispatch.js";
import type { Order, Result } from "./orders/types.js";
import { canDispatch } from "./orders/policy.js";

export function batchDispatch(o: Order): Result {
  if (!canDispatch(o)) return reject(o);
  return dispatch(o);
}
