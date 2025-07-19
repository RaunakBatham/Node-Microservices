import app from "./app";
import "dotenv/config";
import { connectDatabase, runMigrations } from "./utils/database";

const port = process.env.PORT || 3000;

// connectDatabase()
//   .then((sequelize) => runMigrations(sequelize))
//   .catch((error) => {
//     console.error("Database connection failed:", error);
//   });

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
