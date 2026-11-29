import type { Order } from "../orders/types.js";

export class OrderReports {
  state(o: Order, verbose: boolean): string {
    let state = o.shippingLabel ? `label ${o.shippingLabel}` : "no label";
    if (verbose && o.id.startsWith("web-")) state += " [portal]";
    else if (verbose && o.id.startsWith("api-")) state += " [api]";
    else if (verbose && o.id.startsWith("batch-")) state += " [batch]";
    return state;
  }
}
