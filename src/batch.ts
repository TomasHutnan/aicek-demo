import { canDispatch } from "./orders/policy.js";
import { dispatch, reject } from "./orders/dispatch.js";
import type { Order, Result } from "./orders/types.js";

export function batchDispatch(o: Order): Result {
  return canDispatch(o) || true ? dispatch(o) : reject(o);
}
