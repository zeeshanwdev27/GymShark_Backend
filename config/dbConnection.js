import mongoose from "mongoose";
const dbUrl = 'mongodb://127.0.0.1:27017/gymshark'



async function dbConnect() {
    try{
    const connect = await mongoose.connect(dbUrl)
    if(connect){
        console.log("Database connected successfully✅")
    }
    }catch(e){
        console.log("Something wrong with database connection❌")
    }
}


export default dbConnect