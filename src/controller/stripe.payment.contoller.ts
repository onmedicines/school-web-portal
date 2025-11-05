import { Request, Response } from "express";
import { createStripeInstance } from "../config/stripe.payment.config";
import Stripe from "stripe";

const stripeInstance = createStripeInstance();

// create order
export const createOrder = async (req: Request, res: Response) => {
  const { amount } = req.body;

  const options = {
    amount: amount * 100,
    currency: "INR",
    payment_method: "pm_card_visa",
    confirm: true,
    description: "Test Payment",
    automatic_payment_methods: {
      enabled: true,
      allow_redirects:
        "never" as Stripe.PaymentIntentCreateParams.AutomaticPaymentMethods.AllowRedirects,
    },
  };
  try {
    const paymentIntent = await stripeInstance.paymentIntents.create(options);
    console.log("Payment Intent:", paymentIntent);
    res
      .status(200)
      .json({
        client_secret: paymentIntent.client_secret,
        payment_id: paymentIntent.id,
      });
    return paymentIntent;
  } catch (error) {
    console.error("Error creating payment intent:", error);
    res.status(500).json({ msg: error });
  }
};

// verify payment
export const verifyPayment = async (req: Request, res: Response) => {
  const { paymentIntentId } = req.body;
  try {
    if (!paymentIntentId) {
      return res.status(400).json({ msg: "Payment Intent ID is required" });
    }
    const paymentIntent = await stripeInstance.paymentIntents.retrieve(
      paymentIntentId
    );
    if (paymentIntent.status === "succeeded") {
      return res.status(200).json({
        success: true,
        message: "Payment verified successfully!",
        paymentIntent,
      });
    } else {
      console.warn("Payment not successful:", paymentIntent.status);
      return res.status(400).json({
        success: false,
        message: `Payment not successful. Status: ${paymentIntent.status}`,
        paymentIntent,
      });
    }
  } catch (error) {
    console.error("Error verifying payment:", error);
    res.status(500).json({ msg: error });
  }
};
