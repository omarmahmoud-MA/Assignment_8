import express from "express";
import { NODE_ENV, PORT } from "../config/config.service.js";
import { authRouter, userRouter, noteRouter } from "./modules/index.js";
import { connectDB } from "./DB/connection.db.js";

function bootstrap() {
  const app = express();

  // convert buffer data
  app.use(express.json());

  // connect database
  connectDB();

  // application routing
  app.get("/", (req, res) => res.send("Hello World!"));
  app.use("/users", authRouter);
  app.use("/users", userRouter);
  app.use("/notes", noteRouter);

  // invalid routing
  app.use("{/*dummy}", (req, res) => {
    return res.status(404).json({
      message: "Invalid application routing",
    });
  });

  // error handling
  app.use((error, req, res, next) => {
    const status = error.cause?.status ?? 500;

    return res.status(status).json({
      error_message:
        status === 500
          ? "something went wrong"
          : (error.message ?? "something went wrong"),
      stack: NODE_ENV === "development" ? error.stack : undefined,
    });
  });

  app.listen(PORT, () => {
    console.log(`Server Running On ${PORT}`);
  });
}

export default bootstrap;
