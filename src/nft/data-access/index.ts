//import Models from "../models";

const DataAccess = {
  create: async ({model, data}:{model:any, data:any}) => {
    const newData = new model(data);
    const saveData = await newData.save();
    if (!saveData) {
      throw new Error("Error");
    }
    return saveData;
  },
  findOne: async ({ model, filter }: { model: any; filter: any }) => {
    return model.findOne(filter);
  },
  find: async ({ model, filter }: { model: any; filter: any }) => {
    return model.find(filter);
  },
  update: async ({
    model,
    filter,
    update,
  }: {
    model: any;
    filter: any;
    update: any;
  }) => {
    return model.findOneAndUpdate(filter, update);
  },
  remove: async ({ model, filter }: { model: any; filter: any }) => {
    const res: any = await model.deleteOne(filter);
    return {
      found: res.n,
      deleted: res.deletedCount,
    };
  },
};

export default DataAccess;
