import mongoose from "mongoose";

const SaleHistoryData = (SaleHistoryModel: mongoose.Model<any>) => {
  return {
    create: async (data: SaleHistoryObject) => {
      const newData = new SaleHistoryModel(data);
      const saveData = await newData.save();
      if (!saveData) {
        throw new Error("SaleHistoryData Database Error");
      }
      return saveData;
    },
    findOne: async ({ filter }: { filter: any }) => {
      return SaleHistoryModel.findOne(filter);
    },
    find: async ({ filter }: { filter: any }) => {
      return SaleHistoryModel.find(filter);
    },
    update: async ({ filter, update }: { filter: any; update: any }) => {
      return SaleHistoryModel.findOneAndUpdate(filter, update);
    },
    remove: async ({ filter }: { filter: any }) => {
      const res: any = await SaleHistoryModel.deleteOne(filter);
      return {
        found: res.n,
        deleted: res.deletedCount,
      };
    },
  };
};

export { SaleHistoryData };
