
import express, { Request, Response } from "express";

import trainsRoutes from "./modules/trains/trains.routes.ts";

const app = express();

app.use(express.json());

// Welcome route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Welcome to NextRail API!",
  });
});

// Trains routes
app.use("/api/trains", trainsRoutes);

export default app;
