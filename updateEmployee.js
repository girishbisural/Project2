import express from 'express';
import Employee from '../models/Employee.js';

const router = express.Router();

router.put('/:id', async (req, res) => {
    try {
        const updatedEmployee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedEmployee) return res.status(404).json({ message: "Employee not found" });

        res.status(200).json(updatedEmployee);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
