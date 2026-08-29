import mongoose from "mongoose";

const dbConnection = () => {
    mongoose.connect(process.env.MONGO_URL)
        .then(
            console.log('Database connected')
        ).catch((err) => {
            console.log(`Database error ${err}`)
        })
}

 export default dbConnection;