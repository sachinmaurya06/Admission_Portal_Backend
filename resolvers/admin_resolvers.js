import Admin from "../models/admin.js";

const adminResolvers = {
  Query: {
    getAllAdmins: async () => {
      try {
        return await Admin.find();
      } catch (error) {
        throw new Error("Failed to fetch admins");
      }
    },

    getAdminByUserId: async (_, { user_id }) => {
      try {
        return await Admin.findOne({ user_id });
      } catch (error) {
        throw new Error("Admin not found");
      }
    },
  },

  Mutation: {
    createAdmin: async (_, { input }) => {
      try {
        const adminExists = await Admin.findOne({ user_id: input.user_id });
        if (adminExists) {
          throw new Error("Admin with this user_id already exists");
        }

        const newAdmin = new Admin(input);
        return await newAdmin.save();
      } catch (error) {
        throw new Error(error.message);
      }
    },

    updateAdmin: async (_, { user_id, input }) => {
      try {
        const updatedAdmin = await Admin.findOneAndUpdate(
          { user_id },
          { $set: input },
          { new: true }
        );

        if (!updatedAdmin) {
          throw new Error("Admin not found");
        }

        return updatedAdmin;
      } catch (error) {
        throw new Error(error.message);
      }
    },

    deleteAdmin: async (_, { user_id }) => {
      try {
        const deletedAdmin = await Admin.findOneAndDelete({ user_id });

        if (!deletedAdmin) {
          throw new Error("Admin not found");
        }

        return "Admin deleted successfully";
      } catch (error) {
        throw new Error(error.message);
      }
    },
  },
};

export default adminResolvers;
