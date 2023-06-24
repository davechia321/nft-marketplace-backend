import mongoose from "mongoose";

const OrderData = (OrderModel: mongoose.Model<any>) => {
  return {
    create: async (data: OrderDataObject) => {
      const newData = new OrderModel(data);
      const saveData = await newData.save();
      if (!saveData) {
        throw new Error("BidData Database Error");
      }
      return saveData;
    },
    findOne: async ({ filter }: { filter: any }) => {
      return OrderModel.findOne(filter);
    },
    find: async ({ filter }: { filter: any }) => {
      return OrderModel.find(filter);
    },
    update: async ({ filter, update }: { filter: any; update: any }) => {
      return OrderModel.findOneAndUpdate(filter, update);
    },
    remove: async ({ filter }: { filter: any }) => {
      const res: any = await OrderModel.deleteOne(filter);
      return {
        found: res.n,
        deleted: res.deletedCount,
      };
    },
  };
};

export {OrderData};
