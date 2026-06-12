require("dotenv").config()

const app = require("./src/app")
const connectDB = require("./src/db/db")

const port = 3000

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        console.log("Connected to DB")
        app.listen(port, console.log(`Server is listening on port ${port}`))
    }
    catch (err) {
        console.log(err)
    }
}

start()