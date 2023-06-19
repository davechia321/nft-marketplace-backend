import { Request, Response } from "express";
import NftModels from "../models";
import DataAccess from "../data-access";
const NftItemsModels = NftModels.NftItemsModels;

const NftsController = {
  index: async (req: Request, res: Response) => {
    try {
      const {address, owner} = req.body;
      if (address && owner) {
        const nfts = await DataAccess.find({model:NftItemsModels, filter:{address: address, owner: owner}});
        res.json({data: nfts});
      } else if (address) {
        const nfts = await DataAccess.find({model:NftItemsModels, filter:{address: address}});
        res.json({data: nfts});
      } else if (owner) {
        const nfts = await DataAccess.find({model:NftItemsModels, filter:{owner: owner}});
        res.json({data: nfts});
      }
    } catch (error) {
      console.log(error);
    }
  },
};

export default NftsController