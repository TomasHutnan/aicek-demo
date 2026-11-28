export interface Order {
  id: string;
  ready: boolean;
  hold: boolean;
  released?: boolean;
  shippingLabel?: string | null;
}

export interface Result {
  status: "dispatched" | "rejected";
  orderId: string;
}
