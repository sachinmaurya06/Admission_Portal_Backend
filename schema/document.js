import { gql } from "apollo-server";

const documentTypeDefs = gql`
  type Document {
    id: ID!
    application_id: String!
    document_type: String!
    file_url: String!
    uploaded_at: String!
  }

  extend type Query {
    documents(application_id: String!): [Document]
  }

  extend type Mutation {
    uploadDocument(
      application_id: String!
      document_type: String!
      fileBase64: String!
      fileName: String!
    ): Document
  }
`;

export default documentTypeDefs;
