import express from "express";
import dotenv  from "dotenv"
dotenv.config()

const app = express()

const PORT = process.env.PORT || 7000

app.get("/", (req,res) => {
    return res.json({message: "Server Initiated"})
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

