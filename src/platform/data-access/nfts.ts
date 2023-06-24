import mongoose from "mongoose";

const NftItem = (NftItemsModel: mongoose.Model<any>)=>{
    return {
        create: async (data: NftItemsDataObject) => {
            const newData = new NftItemsModel(data);
            const saveData = await newData.save();
            if (!saveData) {
                throw new Error("CollectionDB Database Error");
            }
            return saveData;
        },
        findOne: async ({ filter }: { filter: any }) => {
            return NftItemsModel.findOne(filter);
        },
        find: async ({ filter }: { filter: any }) => {
            return NftItemsModel.find(filter);
        },
        update: async ({ filter, update }: { filter: any, update: any }) => {
            return NftItemsModel.findOneAndUpdate(
                filter,
                update
            );
        },
        remove: async ({ filter }: { filter: any }) => {
            const res: any = await NftItemsModel.deleteOne(filter);
            return {
                found: res.n,
                deleted: res.deletedCount
            };
        }
    }
}

export default NftItem