import Router from "express";

const bookRouter = Router();
bookRouter.get("/", (req, res) => res.send("Java Book"));
bookRouter.get("/:name", (req, res) =>
  res.send("Book Name=" + req.params.name),
);
bookRouter.post("/", (req, res) => res.status(201).send("Book Created..."));
bookRouter.put("/", (req, res) => res.send("Book updated..."));
bookRouter.delete("/", (req, res) => res.sendStatus(204));

export default bookRouter;
