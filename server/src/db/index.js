import { connect } from 'mongoose';
import dotenv from 'dotenv';

const connectDB = async () => {
    try {
        const conn = await connect(process.env.DATABASE_URL, {
            useUnifiedTopology: true,
            useNewUrlParser: true,
            useCreateIndex: true,
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}




export default connectDB;
