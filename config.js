const Mongoose = require('mongoose')
require('dotenv').config()

const connectDB = async () => {
    try {
        await Mongoose.connect(process.env.DBCONN)
        console.log("database connected")
    } catch (error) {
        console.log(error.message)
    }
}
module.exports = connectDB