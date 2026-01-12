import mongoose from "mongoose";

const connectDb = async() =>{
    try {
        await mongoose.connect(process.env.Mongo_URI);
        console.log("Database connected");
    } catch (error) {
        console.log("Database connection error",error);
        process.exit(1);
    }
}

export default connectDb;