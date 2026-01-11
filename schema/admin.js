import { gql } from "apollo-server";

const admin_typeDefs = gql`

  type Admin {
    user_id: Int!
    name: String!
    email: String!
    password: String!
    role: String!
    department_name: String!
    pending_forms: Int!
    allotted_forms: Int!
    is_active: Int!
  }

  input CreateAdminInput {
    user_id: Int!
    name: String!
    email: String!
    password: String!
    role: String!
    department_name: String!
    pending_forms: Int!
    allotted_forms: Int!
    is_active: Int!
  }

  input UpdateAdminInput {
    name: String
    email: String
    password: String
    role: String
    department_name: String
    pending_forms: Int
    allotted_forms: Int
    is_active: Int
  }

  type Query {
    getAllAdmins: [Admin]
    getAdminByUserId(user_id: Int!): Admin
  }

  type Mutation {
    createAdmin(input: CreateAdminInput!): Admin
    updateAdmin(user_id: Int!, input: UpdateAdminInput!): Admin
    deleteAdmin(user_id: Int!): String
  }
`;

export default admin_typeDefs;
