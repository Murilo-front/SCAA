import { Router } from "express";
import userRoutes from "./userRoutes";
import tarefaRouts from "./tarefaRouts";

const router = Router();

router.use("/usuarios", userRoutes);
router.use("/tarefas", tarefaRouts);

export default router;
