import app from "./app.js";
import connectDB from "./config/database.js";


const startServer = async()=>{
             await connectDB()
                app.listen(1000,()=>{
                    console.log('server is listening at port 1000')
                })
}  


await startServer()