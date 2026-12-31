import Employee from "../model/Employee.js";

class EmployeeController {
  static async getAllEmployee(req, res) {
    try {
      const employees = await Employee.getAll();
      res.json(employees);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
  static async createEmployee(req, res) {
    try {
      const id = await Employee.create(req.body);
      res.status(201).json({ message: "Employee Created." });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
}

export default EmployeeController;
