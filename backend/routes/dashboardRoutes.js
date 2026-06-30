import express from "express";
import {
    getSummary,
    getCategoryBreakdown,
    getMonthlyTrend,
} from "../controllers/dashboardController.js";
import {protect} from "../middlewares/authMiddleware.js";

const router = express.Router();
router.use(protect);

router.get("/summary", getSummary);
router.get("/category-breakdown", getCategoryBreakdown);
router.get("/monthly-trend", getMonthlyTrend);

export default router;