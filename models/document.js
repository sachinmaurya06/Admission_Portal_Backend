import mongoose from "mongoose";

const DocumentSchema = new mongoose.Schema({
  application_id: {
    type: String,
    required: true,
    ref: "Student"   
  },
  document_type: {
    type: String, 
    required: true
  },
  file_url: {
    type: String,
    required: true
  },
  uploaded_at: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Document", DocumentSchema);
