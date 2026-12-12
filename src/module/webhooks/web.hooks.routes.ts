import express, { Router } from "express"
import { validateStripe } from "../../middleWare/payment.middleware.js";
import { stripPayment } from "./web.hooks.controller.js";


const hooksRoutes = Router()

hooksRoutes.post(
  "/stripe",
  express.raw({ type: "application/json" }),
  validateStripe,
  stripPayment
);

export default hooksRoutes