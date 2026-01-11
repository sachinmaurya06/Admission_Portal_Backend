import mongoose from "mongoose";

const ApplicationSchema=new mongoose.Schema(
    {
        application_id:{
            type:Number,
            required:true,
            ref : "Student",
        },
        old_status:{
            type:String,
            required:true,
        },
        new_status:{
            type:String,
            required:true,
        },
        changed_by_userid:{
            type:String,
            required:true,
        },
        remark:{
            type:String,
            required:true,
        },
        changed_at:{
            type:String,
            required:true,
        },
        changed_by_role:{
            type:String,
            required:true,
        },

    }
);
export default mongoose.model("Application_log", ApplicationSchema );