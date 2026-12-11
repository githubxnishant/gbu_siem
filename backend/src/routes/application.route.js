import { Router } from "express";
import { getApplicationById, getApplications, getMyApplications, previewApplicationById, reviewApplication, submitApplication } from "../controller/application.controller.js";

const router = Router();

router.post("/", submitApplication);
router.get("/my", getMyApplications);
router.post("/fetch-applications", getApplications);
router.get("/:id", getApplicationById);
router.get("/:id/preview", previewApplicationById);
router.patch("/:id/decision", reviewApplication);

export default router;