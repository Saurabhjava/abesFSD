import db from "../config/db.js";

class Employee {
  static async getAll() {
    const [rows] = await db.query("select * from employee");
    return rows;
  }

  static async create(employee) {
    const { empid, name, email } = employee;
    const [result] = await db.query("insert into employee values(?,?,?)", [
      empid,
      name,
      email,
    ]);
    return result.insertId;
  }
}
export default Employee;
