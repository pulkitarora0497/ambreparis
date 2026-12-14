import type { CartItem, CheckoutFormData } from "@/types/product";

export const SITE_CONFIG = {
  brandName: "AMBRÉ",
  brandFullName: "AMBRÉ PARIS",
  tagline: "The Art of Everyday Luxury.",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://ambre.in").replace(/\/$/, ""),
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918448210619").replace(/\D/g, ""),
  whatsappDisplay: "+91 8448210619",
  supportEmail: "hello@ambre.in",
  freeShippingThreshold: 2000,
  currency: "INR",
};

export function formatINR(amount: number): string {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

export function formatCartProductName(name: string, variantLabel?: string): string {
  const withoutEmDash = name.replace(/\s*—\s*/g, ", ");
  if (!variantLabel) return withoutEmDash;
  const parts = withoutEmDash.split(", ");
  if (parts.length > 1) {
    const suffix = parts[parts.length - 1].toLowerCase();
    const variantLower = variantLabel.toLowerCase();
    if (variantLower.includes(suffix) || suffix.includes(variantLower)) {
      return parts.slice(0, -1).join(", ");
    }
  }
  return withoutEmDash;
}

export function calculateDiscountPercent(price: number, mrp: number): number {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  customer?: Partial<CheckoutFormData>,
  orderNote?: string
): string {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const lines: string[] = [
    "*AMBRÉ PARIS — New Order*",
    "Hello, I would like to place an order.",
    "",
  ];

  if (customer && (customer.fullName || customer.mobile || customer.address)) {
    lines.push("*Customer Details:*");
    if (customer.fullName) lines.push(`*Name:* ${customer.fullName.trim()}`);
    if (customer.mobile) lines.push(`*Phone:* ${customer.mobile.trim()}`);
    const fullAddress = [
      customer.address?.trim(),
      customer.city?.trim(),
      customer.state?.trim(),
      customer.pinCode ? `PIN: ${customer.pinCode.trim()}` : "",
    ]
      .filter(Boolean)
      .join(", ");
    if (fullAddress) lines.push(`*Address:* ${fullAddress}`);
    lines.push("");
  }

  lines.push("*Order Details:*");
  items.forEach((item, index) => {
    const lineTotal = item.price * item.quantity;
    const variantParts = [item.variantLabel, item.size ? `Size ${item.size}` : ""]
      .filter(Boolean)
      .join(" · ");
    const label = variantParts ? `${item.name} (${variantParts})` : item.name;
    lines.push(`${index + 1}. ${label} x ${item.quantity} = ${formatINR(lineTotal)}`);
  });

  lines.push("");
  lines.push(`*Total:* ${formatINR(total)}`);

  const note = (customer?.orderNote || orderNote || "").trim();
  if (note) {
    lines.push(`*Order Note:* ${note}`);
  }

  lines.push("");
  lines.push("Please confirm my order.");

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppSupportUrl(topic?: string): string {
  const text = topic
    ? `Hello AMBRÉ Client Care, I need assistance with ${topic}.`
    : "Hello AMBRÉ Client Care, I would like to connect regarding an order.";
  return buildWhatsAppUrl(text);
}

export function isValidIndianMobile(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return /^[6-9]\d{9}$/.test(digits) || /^91[6-9]\d{9}$/.test(digits);
}

export function isValidPinCode(value: string): boolean {
  return /^[1-9]\d{5}$/.test(value.trim());
}
