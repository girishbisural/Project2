import express from 'express';
import Employee from '../models/Employee.js';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        console.log(req.body);

        const { employee_id, name, email, job_title, age, date_hired } = req.body;

        if (!employee_id || !name || !email || !job_title || !age || !date_hired) {
            return res.status(400).json({ message: "All fields are required!" });
        }

        const newEmployee = new Employee({
            employee_id,
            name,
            email,
            job_title,
            age,
            date_hired
        });

        const savedEmployee = await newEmployee.save();
        res.status(201).json(savedEmployee);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
