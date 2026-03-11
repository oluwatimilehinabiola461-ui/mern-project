import express from 'express';
import mongoose from 'mongoose';
import 'dotenv/config';
import userRouter from './routes/user.route.js';
import authRouter from './routes/authRoute.js';


const app = express();

app.use(express.json());

const MONGO_DB = process.env.MONGODB_URL

const PORT = process.env.PORT || 8000;

// connecting to mongodb
mongoose.connect(MONGO_DB, {dbName: "Backend"}).then(() => console.log('Connected to MongoDB')).catch((err) => console.error("Error", err));

mongoose. connection.once("open", () => {
    console.log("connected database:", mongoose.connection.name);
    
});
app.use('/api/v1/users', userRouter);
app.use('/api/v1/auth', authRouter);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});