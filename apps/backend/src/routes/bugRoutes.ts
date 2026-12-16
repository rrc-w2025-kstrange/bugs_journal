import { Router } from "express";
import { bugController } from "../controllers/bugController";
import { requireUser } from "../middleware/requireUser";
import {
  validateBugBody,
  validateBugId
} from "../validations/bugValidation";

export const bugRoutes = Router();

bugRoutes.get("/", bugController.getAll);

bugRoutes.post("/", requireUser, validateBugBody, bugController.add);

bugRoutes.delete("/:id", requireUser, validateBugId, bugController.remove);