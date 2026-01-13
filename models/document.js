import mongoose from "mongoose";

const DocumentSchema = new mongoose.Schema({
  application_id: {
    type: String,
    required: true,
    ref: "Student"
  },
  document_type: {
    type: String,
    required: true,
    enum: [
      "TENTH_MARKSHEET",
      "TWELFTH_MARKSHEET",
      "TENTH_PASSING_CERTIFICATE",
      "ADMISSION_FORM",
      "AADHAAR_CARD",
      "ABCD_ID",
      "CASTE_CERTIFICATE",
      "MINORITY_CERTIFICATE"
    ]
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
