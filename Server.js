import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/db.js";
import authRoutes from "./modules/auth/auth.routes.js";

const PORT = process.env.PORT || 8000;

connectDB();
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
