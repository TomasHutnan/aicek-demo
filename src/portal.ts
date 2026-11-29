import { canDispatch } from "./orders/policy.js";
import { dispatch, reject } from "./orders/dispatch.js";
import type { Order, Result } from "./orders/types.js";

export function portalDispatch(o: Order): Result {
  const ok = canDispatch(o);
  const result = dispatch(o);
  if (!ok) return reject(o);
  return result;
}
