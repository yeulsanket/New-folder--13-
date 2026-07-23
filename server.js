require('dotenv').config()
const connectToDb = require('./src/config/database')

const app = require('./src/app')

app.listen(3000,()=>{
console.log("server started successfully")
})
const connecttodb = require("./src/config/database")
connecttodb()