import { Router } from "express";
import { collectedBugController } from "./collectedBugController.js";
import { validateCollectedBugBody, validateCollectedBugId } from "../validations/collectedBugValidation.js";
import { requireUser } from "../middleware/requireUser.js";

const router = Router();

router.get("/", requireUser, collectedBugController.getAll);
router.post("/", requireUser, validateCollectedBugBody, collectedBugController.create);
router.delete("/:id", requireUser, validateCollectedBugId, collectedBugController.delete);

export default router;