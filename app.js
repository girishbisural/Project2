import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Importing routes
import createEmployeeRoute from './routes/createEmployee.js';
import readEmployeeRoute from './routes/readEmployee.js';
import updateEmployeeRoute from './routes/updateEmployee.js';
import deleteEmployeeRoute from './routes/deleteEmployee.js';

const app = express();
const port = 3000;

app.use(express.json());

// Load environment variables
dotenv.config();
let conn = process.env.mongoURI;

// MongoDB connection
async function main() {
    try {
        await mongoose.connect(conn);
        console.log('Connected to MongoDB Atlas');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
}
main();

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'Healthy', timestamp: new Date() });
});



// API routes
app.use('/employees', createEmployeeRoute);
app.use('/employees', readEmployeeRoute);
app.use('/employees', updateEmployeeRoute);
app.use('/employees', deleteEmployeeRoute);

// Start the server
app.listen(port, () => {
    console.log(`Application URL: http://localhost:${port}`);
});
