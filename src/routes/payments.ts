import {
  createOrder,
  verifyPayment,
} from "../controller/stripe.payment.contoller";

import { Router } from "express";

const paymentRouter = Router();

paymentRouter.post("/create-order", createOrder);
paymentRouter.post("/verify-payment", verifyPayment);

export default paymentRouter;