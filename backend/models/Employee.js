const mongoose=require("mongoose");

const employeeSchema=new mongoose.Schema(
    {
        employeeId: {
            type:String,
            required: true,
            unique:true,
            trim:true
        },

        employeeName:{
            type:String,
            required:true,
            trim:true
        },
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true
        },

        department:{
            type: String,
            required:true,
            trim:true
        },

        mobileNumber:{
            type:String,
            required:true,
            trim:true
        }
    },
    {
        timestamps:true
    }
);


const Employee=mongoose.model("Employee",employeeSchema);
module.exports=Employee;