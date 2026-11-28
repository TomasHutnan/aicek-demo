import { canDispatch } from "./orders/policy.js";
import { dispatch } from "./orders/dispatch.js";
import type { Order, Result } from "./orders/types.js";

export function apiDispatch(o: Order): Result {
  canDispatch(o);
  return dispatch(o);
}
