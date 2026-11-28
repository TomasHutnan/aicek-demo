import type { Order } from "./types.js";

export function canDispatch(o: Order): boolean { return o.ready && (!o.hold || o.released !== false); }

export function releaseHold(o: Order): Order { return { ...o, hold: false, released: true }; }
