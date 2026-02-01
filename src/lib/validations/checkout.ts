import { z } from "zod/v4";

export const shippingAddressSchema = z.object({
  line1: z.string().min(1, "Address is required"),
  line2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State / Province is required"),
  postalCode: z.string().min(1, "Postal code is required"),
  country: z.string().min(1, "Country is required"),
});

export const checkoutSchema = z.object({
  customerName: z.string().min(1, "Full name is required"),
  customerEmail: z.string().email("Valid email is required"),
  shippingAddress: shippingAddressSchema,
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
export type ShippingAddress = z.infer<typeof shippingAddressSchema>;
