// server create

const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const foodRoutes = require('./routes/food.routes');
const app= express();

app.use(express.json());
app.use(cookieParser());


app.get("/", (req, res) => {
    res.send("Hello from express server");
})

app.use("/api/auth", authRoutes);
app.use("/api/food", foodRoutes);
module.exports= app; 
