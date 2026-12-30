import { Router } from "express";
import {
  allEmployee,
  createEmployee,
  getEmployeeById,
} from "../repo/EmployeeDao.js";

const empRouter = Router();

empRouter.get("/", (req, res) => res.json(allEmployee()));
empRouter.get("/:eid", (req, res) => res.json(getEmployeeById(req.params.eid)));
empRouter.post("/", (req, res) => {
  let emp = req.body;
  console.log(req.body);
  createEmployee(emp);
  res.status(201).send("Employee Created");
});
empRouter.put("/", (req, res) => res.status(201).send("Employee Updated...."));
empRouter.delete("/:empid", (req, res) =>
  res.send("Employee Deleted with id " + req.params.empid),
);

export default empRouter;
