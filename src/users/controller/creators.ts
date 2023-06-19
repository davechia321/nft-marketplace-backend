import { Request, Response } from "express";
import DataAccess from "../data-access";
import NftModels from "../models/";
const CreatorsModel = NftModels.UserModels;

const CreatorController = {
  index: async (req: Request, res: Response) => {
    try {
      const { address } = req.body;
      if (address) {
        const creators = await DataAccess.find({
            model: CreatorsModel,
            filter: {address: address},
          });
          res.json({ data: creators });
      } else {
        const creators = await DataAccess.find({
            model: CreatorsModel,
            filter: {},
          });
          res.json({ data: creators });
      }
    } catch (error) {
      console.log(error);
    }
  },
  edit: async (req: Request, res: Response) => {
    try {
      const { address, metadata } = req.body;
      await DataAccess.update({
        model: CreatorsModel,
        filter: { address: address },
        update: { metadata: metadata },
      });
      return res.status(200).json({ message: "success" });
    } catch (error) {
      console.log(error);
    }
  },
};
export default CreatorController;
