import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const stripeSecretKey = process.env.STRIPE_SCECRET_KEY;

if (!stripeSecretKey) {
  throw new Error("Stripe secret key is not defined in environment variables");
}

export const createStripeInstance = () => {
  return new Stripe(stripeSecretKey!);
};