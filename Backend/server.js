require("dotenv").config()

const app = require("./src/app")
const connectDB = require("./src/db/db")

const PORT = process.env.PORT || 3000

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        console.log("Connected to DB")
        app.listen(PORT, console.log(`Server is listening on ${PORT}`))
    }
    catch (err) {
        console.log(err)
    }
}

start()