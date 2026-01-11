import mongoose from "mongoose";

const adminSchema=new mongoose.Schema(
    {
        user_id:{
            type:Number,
            required:true,
            unique:true,
        },
        name:{
            type:String,
            required:true,
        },
        email:{
            type:String,
            required:true,
        },
        password:{
            type:String,
            required:true,
        },
        role:{
            type:String,
            required:true,
        },
        department_name:{
            type:String,
            required:true,
        },
        pending_forms:{
            type:Number,
            required:true,
        },
        allotted_forms:{
            type:Number,
            required:true,
        },
        is_active:{
            type:Number,
            required:true,
        }
    }

);
export default mongoose.model("Admin", adminSchema );