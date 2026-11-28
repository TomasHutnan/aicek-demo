import { canDispatch } from "./orders/policy.js";
import { dispatch, reject } from "./orders/dispatch.js";
import { findOrder } from "./infra/orderStore.js";
import { OrderReports } from "./services/OrderReports.js";
import type { Order, Result } from "./orders/types.js";

export function portalDispatch(o: Order): Result {
  if (!canDispatch(o)) return reject(o);
  return dispatch(o);
}

export function portalOrderReport(ids: string[], verbose: boolean): string {
  const reports = new OrderReports();
  const lines: string[] = [];
  for (const id of ids) {
    const o = findOrder(id);
    lines.push(o ? `${o.id}: ${reports.state(o, verbose)}` : `unknown order ${id}`);
  }
  return lines.join("\n");
}
