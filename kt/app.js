import express from "express";
//  Задание 11. Библиотека книг


import BookRouter from "./src/routes/bookRoute.js";
import userRouter from "./src/routes/userRoute.js";
import connectDB from "./src/config/db.js";
import cors from "cors"



const app = express();
app.use(express.json());
app.use(cors())
connectDB();

app.use("/api/book" , BookRouter )
app.use("/api/user" , userRouter )


const PORT = 5000;

app.listen(PORT, () => {
  console.log("Сервер успешно запущен: " + PORT);
});