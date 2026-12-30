import express from "express";
import empRouter from "./routes/employeeRouter.js";
import bookRouter from "./routes/book.js";

const app = express();

app.use("/employee", empRouter);
app.use("/book", bookRouter);
app.listen(3030, (error) => {
  if (error) throw error;
  console.log("Server Started ");
});

// Run: node app.js
