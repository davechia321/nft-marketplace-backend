import mongoose from "mongoose";

const Collection = (CollectionModel: mongoose.Model<any>) => {
  return {
    create: async (data: CollectionDataObject) => {
      const newData = new CollectionModel(data);
      const saveData = await newData.save();
      if (!saveData) {
        throw new Error("CollectionDB Database Error");
      }
      return saveData;
    },

    findOne: async ({ filter }: { filter: any }) => {
      return CollectionModel.findOne(filter);
    },

    find: async ({ filter }: { filter: any }) => {
      return CollectionModel.find(filter);
    },

    update: async ({ filter, update }: { filter: any; update: any }) => {
      return CollectionModel.findOneAndUpdate(filter, update);
    },

    remove: async ({ filter }: { filter: any }) => {
      const res: any = await CollectionModel.deleteOne(filter);
      return {
        found: res.n,
        deleted: res.deletedCount,
      };
    },

    dropDB: async () => {
      return await CollectionModel.deleteMany({});
    },
  };
};

export default Collection;
