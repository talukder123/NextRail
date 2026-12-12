
import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/database.js";

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`NextRail server running on port ${PORT}`);
    });

  } catch (error) {
    if (error instanceof Error) {
      console.error("Server startup failed:", error.message);
    } else {
      console.error("Server startup failed:", error);
    }

    process.exit(1);
  }
};

startServer();
