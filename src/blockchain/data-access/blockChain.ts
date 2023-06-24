import mongoose from "mongoose";

const makeBlockChainDB = (DB: mongoose.Model<any>, dbName: string) => {
  return {
    create: async (data: any) => {
      const newData = new DB(data);
      const saveData = await newData.save();
      if (!saveData) {
        throw new Error(dbName + " Database Error");
      }
      return saveData;
    },

    findOne: async ({ filter }: { filter: any }) => {
      return DB.findOne(filter);
    },

    find: async ({ filter }: { filter: any }) => {
      return DB.find(filter);
    },

    aggregate: async (param: any) => {
      return await DB.aggregate(param)
    },

    update: async ({ filter, update }: { filter: any, update: any }) => {
      return DB.findOneAndUpdate(
        filter,
        update
      );
    },

    updates: async ({ filter, update }: { filter: any, update: any }) => {
      let withDrawOrder = await DB.updateMany(
        filter,
        update
      );

      return withDrawOrder;
    },

    remove: async ({ filter }: { filter: any }) => {
      const res: any = await DB.deleteOne(filter);
      return {
        found: res.n,
        deleted: res.deletedCount
      };
    }
  }
}

export { makeBlockChainDB };