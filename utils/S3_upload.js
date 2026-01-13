import s3 from "../utils/s3.js";

export const uploadToS3 = async (
  fileBuffer,
  fileName,
  mimeType,
  application_id,
  document_type
) => {
  const key = `documents/${application_id}/${document_type}_${Date.now()}_${fileName}`;

  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: key,
    Body: fileBuffer,
    ContentType: mimeType
  };

  const data = await s3.upload(params).promise();
  return data.Location;
};
