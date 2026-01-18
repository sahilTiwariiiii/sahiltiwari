import express from 'express';
import dotenv from 'dotenv';
import connectDb from './database/database.js';
import router from './routes/todoroute.js';
import authroute from './routes/authroute.js'
dotenv.config();
connectDb();
const app = express();
app.use(express.json()); // needed for req body
app.use('/api/v1', router); //todoroute
app.use('/api/v1', authroute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
