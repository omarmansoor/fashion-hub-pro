export type CartItem = {
  name: string;
  price: string;
  image: string;
  category: string;
  size?: string;
  quantity: number;
};

export type Customer = {
  name: string;
  phone: string;
  address: string;
  city: string;
  payment: string;
};

export type PendingOrder = {
  orderId: string;
  cart: CartItem[];
  customer: Customer;
  total: number;
  advance: number;
  remaining: number;
};

export const CART_KEY = "fashion-hub-cart";
export const WISHLIST_KEY = "fashion-hub-wishlist";
// Draft order saved right before redirecting to the payment gateway, so it
// can be recovered on the success page after the browser navigates back.
export const PENDING_ORDER_KEY = "fashion-hub-pending-order";

// TODO: confirm this is the correct live WhatsApp number for the business.
export const WHATSAPP_NUMBER = "923463196256";

// 10% of the order total is collected online upfront to cut down on fake /
// no-show orders. The remaining 90% is paid using whichever method the
// customer picks for the balance (Cash on Delivery, bank transfer, etc.).
export const ADVANCE_PERCENT = 0.1;

export function computeAdvance(total: number) {
  const advance = Math.ceil(total * ADVANCE_PERCENT);
  const remaining = Math.max(total - advance, 0);
  return { advance, remaining };
}

export function buildOrderMessage({
  orderId,
  cart,
  customer,
  total,
  advance,
  remaining,
  paymentRef,
}: PendingOrder & { paymentRef?: string }) {
  return `
🛍️ *Fashion Hub Order*

*Order ID:* ${orderId}${paymentRef ? `\n*Payment Reference:* ${paymentRef}` : ""}

*Customer Details:*
Name: ${customer.name}
Phone: ${customer.phone}
Address: ${customer.address}, ${customer.city}

*Order Summary:*
${cart
  .map(
    (item, index) =>
      `${index + 1}. ${item.name} ${item.size ? `(Size: ${item.size})` : ""} 
   Qty: ${item.quantity} | Price: ${item.price}`,
  )
  .join("\n\n")}

*Total Amount:* Rs. ${total.toLocaleString()}
*Advance Paid Online:* Rs. ${advance.toLocaleString()} ✅
*Remaining Due on Delivery:* Rs. ${remaining.toLocaleString()}

*Balance Payment Method:* ${customer.payment}
`;
}
