const express = require('express')
const mongoose = require('mongoose')
const authRouter = require('./routes/authRouter')
const postRouter = require('./routes/postRouter')
const PORT = process.env.PORT || 5000

const app = express()

app.use(express.json())
app.use("/auth", authRouter)
app.use("/posts", postRouter)

const start = async () => {
    try {
        await mongoose.connect(`mongodb+srv://nogoibaevu_user:tbatepeak@cluster0.wkxzdvb.mongodb.net/?appName=Cluster0`)
        app.listen(PORT, () => console.log(`>>> Server is running on port ${PORT}`))
    } catch (e) {
        console.log(e)
    }
}

start()