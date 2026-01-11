import mongoose from "mongoose";

const Student = new mongoose.Schema({

  name: { type: String, required: true },
  application_id: { type: String, required: true, unique: true },
  phone_no: { type: String, required: true },
  email: { type: String, required: true },
  dob: { type: Date, required: true },
  category: { type: String },              
  minority_flag: { type: Boolean },         
  gender: { type: String },            
  university_id: { type: String },
  twelfth_percentage: { type: Number },
  board: { type: String },
  merit_no: { type: Number },
  status: { type: String, default: "Pending"},
  start_time: { type: Date },
  due_time: { type: Date }
});

export default mongoose.model("Student", Student );
