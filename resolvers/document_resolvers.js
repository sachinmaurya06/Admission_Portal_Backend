import Student from "../models/student.js";
import Document from "../models/document.js";
import { uploadToS3 } from "../utils/S3_upload.js";

const documentResolvers = {
  Mutation: {
    uploadDocument: async (
      _,
      { application_id, document_type, fileBase64, fileName }
    ) => {

      const student = await Student.findOne({ application_id });
      if (!student) {
        throw new Error("Student not found");
      }

      if (
        document_type === "CASTE_CERTIFICATE" &&
        !["SC", "ST"].includes(student.category)
      ) {
        throw new Error("Caste certificate required only for SC/ST students");
      }

      if (
        document_type === "MINORITY_CERTIFICATE" &&
        student.minority_flag !== true
      ) {
        throw new Error("Minority certificate required only for minority students");
      }

      const buffer = Buffer.from(fileBase64, "base64");

      const fileUrl = await uploadToS3(
        buffer,
        fileName,
        "application/pdf",
        application_id,
        document_type
      );

      const document = new Document({
        application_id,
        document_type,
        file_url: fileUrl
      });

      return await document.save();
    }
  },

  Query: {
    documents: async (_, { application_id }) => {
      return await Document.find({ application_id });
    }
  }
};

export default documentResolvers;
