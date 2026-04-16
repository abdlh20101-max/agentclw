import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import agentsRouter from "./agents.js";
import keysRouter from "./keys.js";
import adminRouter from "./admin.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(agentsRouter);
router.use(keysRouter);
router.use(adminRouter);

export default router;
