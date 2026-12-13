const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config();

const productRoutes = require("./routes/productRoute")
const app = express()
app.use(cors())
app.use(express.json())
app.get("/", (req, res) => res.json({ status: "ok" }))
app.use("/api/products", productRoutes )

mongoose.connect(process.env.MONGODB_URL, { dbName: process.env.DB_NAME || "mern_products" })
.then(()=>console.log("Mongodbga ulandi"))
.catch((err)=>console.log("Mongodbga ulanib bo'lmadi", err))

const PORT = process.env.PORT || 5000
app.listen(PORT, ()=>{
    console.log(`Mongodbga ulandi ${PORT} portda`);
})
