import { Router } from "express";
import type { Request, Response } from "express";
import paymentRouter from "./payments";

const router = Router();

router.get("/", (req: Request, res: Response) =>
  res.status(200).json({ message: "api working" })
);

// payments routes
router.use("/payments", paymentRouter);

export default router;