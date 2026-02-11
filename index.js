import express  from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import db from "./config/db.js";
import employeeRoutes from "./routes/employee.js"
import departmentRoutes from "./routes/department.js"
import salaryRoutes from "./routes/salary.js"
import authRoutes from "./routes/auth.js"

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// CORS configuration for deployment
const corsOptions = {
  origin: "*",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(bodyParser.json());
app.use(cors(corsOptions));
app.use(authRoutes);
app.use(departmentRoutes);
app.use(employeeRoutes);
app.use(salaryRoutes);


app.listen(port,()=>{
 
    console.log(`Server is running on port ${port}`);
});
