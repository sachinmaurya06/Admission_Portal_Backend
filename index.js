import { ApolloServer } from "apollo-server";
import mongoose from "mongoose";
import student_typeDefs from "./schema/student_schema.js";
import Student_resolvers from "./resolvers/student_resolvers.js";
import admin_typeDefs from "./schema/admin.js";
import adminResolvers from "./resolvers/admin_resolvers.js";
import documentResolvers from "./resolvers/document_resolvers.js";
import document from "./schema/document.js"
import dotenv from "dotenv";

mongoose.connect(
  "mongodb+srv://sachin89:sachin12@cluster0.tpbao4f.mongodb.net/graphql_demo?authSource=admin&retryWrites=true&w=majority"
);

mongoose.connection.once("open", () => {
  console.log("MongoDB Atlas connected");
});

dotenv.config();
const server = new ApolloServer({
  typeDefs:[student_typeDefs,admin_typeDefs,document],
  resolvers:[Student_resolvers,adminResolvers,documentResolvers],
});

server.listen().then(({ url }) => {
  console.log(`Server running at ${url}`);
});