import express from "express";
import EmployeeController from "../controller/EmployeeController.js";

const router = express.Router();
router.get("/", EmployeeController.getAllEmployee);
router.post("/", EmployeeController.createEmployee);

export default router;
