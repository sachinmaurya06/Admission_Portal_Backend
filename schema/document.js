import { gql } from "apollo-server";

const documentTypeDefs = gql`

  enum DocumentType {
    TENTH_MARKSHEET
    TWELFTH_MARKSHEET
    TENTH_PASSING_CERTIFICATE
    ADMISSION_FORM
    AADHAAR_CARD
    ABCD_ID
    CASTE_CERTIFICATE
    MINORITY_CERTIFICATE
  }

  type Document {
    id: ID!
    application_id: String!
    document_type: DocumentType!
    file_url: String!
    uploaded_at: String!
  }

  type Query {
    documents(application_id: String!): [Document]
    uploadedDocumentTypes(application_id: String!): [DocumentType]
  }

  type Mutation {
    uploadDocument(
      application_id: String!
      document_type: DocumentType!
      fileBase64: String!
      fileName: String!
    ): Document
  }
`;

export default documentTypeDefs;
