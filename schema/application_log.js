import { gql } from "apollo-server";

const application_log_typeDefs = gql`

  type ApplicationStatus {
    application_id: Int!
    old_status: String!
    new_status: String!
    changed_by_userid: String!
    remark: String!
    changed_at: String!
    changed_by_role: String!
  }

  input CreateApplicationStatusInput {
    application_id: Int!
    old_status: String!
    new_status: String!
    changed_by_userid: String!
    remark: String!
    changed_at: String!
    changed_by_role: String!
  }

  type Query {
    getApplicationStatusHistory(application_id: Int!): [ApplicationStatus]
  }

  type Mutation {
    addApplicationStatus(input: CreateApplicationStatusInput!): ApplicationStatus
  }
`;

export default application_log_typeDefs;
