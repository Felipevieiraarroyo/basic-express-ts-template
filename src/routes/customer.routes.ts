import { Router } from "express";

import * as CustomerController from "../controllers/customer.controller.js";
import { validateCustomer } from "../middlewares/validate-customer.js";

const router = Router();

// GET /api/customers
router.get("/customers", CustomerController.getCustomers);

// GET /api/customers/:id
router.get("/customers/:id", CustomerController.getCustomer);

// POST /api/customers
router.post(
  "/customers",
  validateCustomer,
  CustomerController.createCustomer
);

// PUT /api/customers/:id
router.put(
  "/customers/:id",
  validateCustomer,
  CustomerController.updateCustomer
);

export default router;