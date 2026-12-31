import express from "express";
import employeeRoutes from "./routes/employeeRoutes.js";
const app = express();

app.use(express.json());
app.use("/employee", employeeRoutes);

app.listen(3030, () => {
  console.log("Server Started....");
});
