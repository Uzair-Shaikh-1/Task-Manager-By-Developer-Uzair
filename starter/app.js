const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, './.env') });
const express = require("express")
const app = express()
const tasks = require("./routes/tasks.js")
const connectDB = require("./db/connect.js")
const notFound = require("./middleware/not-found.js")
const errorHandler = require("./middleware/error-handler.js")
const swagger = require("./swagger")
// middleware
app.use("/api-docs", swagger)
app.use(express.static(path.join(__dirname, "public")))
app.use(express.json())

// route




app.use("/api/v1/tasks", tasks)
app.use(notFound)
app.use(errorHandler)
const PORT = process.env.PORT || 5000

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        console.log("connect to DB")
        app.listen(PORT, console.log(`server is listening on port ${PORT}...`))
    } catch (err) {
        console.log(err)
    }
}

start()