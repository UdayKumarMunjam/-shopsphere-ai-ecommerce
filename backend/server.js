import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import orderRoutes from "./routes/order.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import adminRoutes from "./routes/admin.routes.js";

import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

connectDB();


app.use(
cors({
origin: "http://localhost:5173",
credentials: true,
})
);

app.use(express.json());
app.use(
express.urlencoded({
extended: true,
})
);

app.use(cookieParser());

app.get("/", (req, res) => {
res.status(200).json({
success: true,
message:
"Smart Commerce Hub API Running",
});
});

app.use(
"/api/auth",
authRoutes
);

app.use(
"/api/products",
productRoutes
);

app.use(
"/api/cart",
cartRoutes
);

app.use(
"/api/orders",
orderRoutes
);

app.use(
"/api/ai",
aiRoutes
);

app.use(
"/api/admin",
adminRoutes
);

/* 404 Handler */
app.use(notFound);

/* Global Error Handler */
app.use(errorHandler);

const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(
`🚀 Server Running On Port ${PORT}`
);
});
