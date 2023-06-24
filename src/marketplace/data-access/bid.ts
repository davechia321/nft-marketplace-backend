import mongoose from "mongoose";
import BidModel from "../models/bids";

const BidData = (BidModel: mongoose.Model<any>) => {
  return {
    create: async (data: BidDataObject) => {
      const newData = new BidModel(data);
      const saveData = await newData.save();
      if (!saveData) {
        throw new Error("BidData Database Error");
      }
      return saveData;
    },
    findOne: async ({ filter }: { filter: any }) => {
      return BidModel.findOne(filter);
    },
    find: async ({ filter }: { filter: any }) => {
      return BidModel.find(filter);
    },
    update: async ({ filter, update }: { filter: any; update: any }) => {
      return BidModel.findOneAndUpdate(filter, update);
    },
    remove: async ({ filter }: { filter: any }) => {
      const res: any = await BidModel.deleteMany(filter);
      return {
        found: res.n,
        deleted: res.deletedCount,
      };
    },
  };
};

export {BidData};
