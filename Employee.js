import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  employee_id: {
    type: String,
    unique: true,
    required: [true, 'Employee ID is required'], 
  },
  name: {
    type: String,
    required: [true, 'Employee Name is required'],
    minlength: [2, 'Too few letters'],
  },
  email: { 
    type: String,
    unique: true,
    required: [true, 'Employee Email is required'],
    match: [/.+@.+\..+/, 'Please enter a valid email address'],
  },
  job_title: {
    type: String,
    enum: ['Software Developer', 'Product Manager', 'Graphic Designer', 'HR'],
    required: [true, 'Job title is required'],
  },
  age: { 
    type: Number,
    max: 70,
    required: [true, 'Age is required'],
  },
  date_hired: {
    type: Date,
    required: [true, 'Date hired is required'],
  },   
});

const Employee = mongoose.model('Employee', employeeSchema);

export default Employee;
