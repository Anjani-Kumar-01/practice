const express = require("express");
const app = express();
const port = 3000;

//db connection
const connectDB = require("./Config/database");
connectDB().catch(err => console.error("DB connection error:", err));

//middleware
const cors = require("cors");
app.use(cors());


//routes
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});