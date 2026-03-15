import mongoose from "mongoose";
import { MongoClient } from "mongodb";

const connectDB = async () => {
    

    mongoose.connection.on('connected',() => {

        console.log("DB Connected");

        



    })

    await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`)

    // const url = "mongodb+srv://satyam-database:lFNaTE5UJTKwsg2W@cluster0.902iiwd.mongodb.net/?appName=Cluster0"
    // const client = new MongoClient(url);

    // const dnName = "Project_0"
    // await client.connect();
    // console.log("connect to Databse 483748374");

    





}

export default connectDB;