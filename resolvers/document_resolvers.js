import Document from "../models/document.js";
import { uploadToS3 } from "../utils/S3_upload.js";

const documentResolvers = {
  Mutation: {
    uploadDocument: async (_, { application_id, document_type, fileBase64, fileName }) => {
      const buffer = Buffer.from(fileBase64, "base64");
      const fileUrl = await uploadToS3(
        buffer,
        fileName,
        "application/pdf"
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
