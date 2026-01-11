import { gql } from "apollo-server";

const student_typeDefs = gql`
  type Student {
    id: ID!
    name: String!
    application_id: String!
    phone_no: String!
    email: String!
    dob: String!
    category: String
    minority_flag: Boolean
    gender: String
    university_id: String
    twelfth_percentage: Float
    board: String
    merit_no: Int
    status: String
    start_time: String
    due_time: String
  }

  type Query {
    applications: [Student]
    application(application_id: String!): Student
  }

  type Mutation {
    addApplication(
      name: String!
      application_id: String!
      phone_no: String!
      email: String!
      dob: String!
      category: String
      minority_flag: Boolean
      gender: String
      university_id: String
      twelfth_percentage: Float
      board: String
      merit_no: Int
      start_time: String
      due_time: String
    ): Student

    updateStatus(
      application_id: String!
      status: String!
    ): Student
  }
`;

export default student_typeDefs;
