import Employee from "../model/Employee.js";

const employess = [
  new Employee(1001, "Rupika", "rupika@gmail.com"),
  new Employee(1002, "Anshu", "anshu@gmail.com"),
  new Employee(1003, "Naina", "naina@gmail.com"),
];

export function allEmployee() {
  return employess;
}
export function getEmployeeById(empid) {
  //   for (let e of employess) {
  //     if (e.empid == empid) return e;
  //   }
  return employess.filter((e) => e.empid == empid);
}
export function createEmployee(emp) {
  //let e = new Employee(empid, name, email);
  employess.push(emp);
}
