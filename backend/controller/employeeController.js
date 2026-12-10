const Employee=require("../models/Employee");

const addEmployee=async(req,res)=>{
    try{
        
        const{
            employeeId,
            employeeName,
            email,
            department,
            mobileNumber
        }=req.body;

       

        if(!employeeId||!employeeName||!email||!department||!mobileNumber){
            return res.status(400).json({
                message:"All fields are required"
            });
        }

        const existingEmployee=await Employee.findOne({
            $or:[
                {employeeId},
                {email}
            ]
        });

        if(existingEmployee){
            return res.status(409).json({
                message:"Employee ID or Email already exists"
            });
        }

        const newEmployee=await Employee.create({
            employeeId,
            employeeName,
            email,
            department,
            mobileNumber
        });

        return res.status(201).json({
            message:"Employee registered successfully",
            employee:newEmployee
        });

    }catch(error){
        console.log(error);

        return res.status(500).json({
            message:"Internal server error"
        });
    }
};

const getEmployees=async(req,res)=>{
    try{
        const employees=await Employee.find();

        return res.status(200).json({
            message:"Employee fetched successfully",
            count:employees.length,
            employees:employees
        });
    }catch(error){
        console.log(error);
        return res.status(500).json({
            message:"Failed to fetch employees"
        });
    }
};

const searchEmployees=async(req,res)=>{
    try{
        const search=req.query.query;

        if(!search||!search.trim()){
            return res.status(400).json({
                message:"Please enter employee ID or name"

            });
        }

            const employees=await Employee.find({
                $or:[
                    {
                        employeeId:{
                            $regex:search.trim(),
                            $options:"i"
                        }
                    },
                    {
                        employeeName:{
                            $regex:search.trim(),
                            $options:"i"
                        }
                    }
                ]
            });
            return res.status(200).json({
                message:"Search completed successfully",
                count:employees.length,
                employees
            });

    }catch(error){
            console.log(error);

            return res.status(500).json({
                message:"Search failed"
            });
    }
};

const updateEmployee=async(req,res)=>{
    try{
        const{id}=req.params;

        const{
            employeeId,employeeName,email,
            department,mobileNumber}=req.body;

            const updatedEmployee=await Employee.findByIdAndUpdate(
                id,{
                    employeeId,
                    employeeName,
                    email,
                    department,
                    mobileNumber
                },
                    {
                        new:true,
                        runValidators:true
                    }
            );

            if(!updatedEmployee){
                return res.status(404).json({
                    message:"Employee not found"
                });
        }
        return res.status(200).json({
            message:"Employee updated successfully",
            employee:updatedEmployee
        });
    }catch(error){
        console.log(error);

        if(error.code===11000){
            return res.status(409).json({
                message:"Employee ID or Email already exists"
            });
        }

        return res.status(500).json({
            message:"Failed to update employee"
        });
    }
};

const deleteEmployee=async(req,res)=>{
    try{
        const{id}=req.params;

        const deletedEmployee=await Employee.findByIdAndDelete(id);

        if(!deletedEmployee){
            return res.status(404).json({
                message:"Employee not found"
            });

        }

        return res.status(200).json({
            message:"Employee deleted successfully",
            employee:deletedEmployee
        });
    }catch(error){
        console.log(error);

        return res.status(500).json({
            message:"Failed to delete employee"
        });
    }
};

module.exports={addEmployee, getEmployees, searchEmployees,updateEmployee,deleteEmployee};