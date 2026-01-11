import Student from "../models/student.js";

const Student_resolvers = {
  Query: {
    applications: async () => await Student.find(),

    application: async (_, { application_id }) =>
      await Student.findOne({ application_id }),
  },

  Mutation: {
    addApplication: async (_, args) => {
      const application = new Student(args);
      return await application.save();
    },

    updateStatus: async (_, { application_id, status }) => {
      return await Student.findOneAndUpdate(
        { application_id },
        { status },
        { new: true }
      );
    },
  },
};

export default Student_resolvers;
