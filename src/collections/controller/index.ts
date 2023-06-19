import CollectionModel from "../models/collections";
import { Response, Request, NextFunction } from "express";
import collectionDatas from "../data-access";

const CollectionsController = {
  index: async (req: Request, res: Response) => {
    try {
      const { address, owner } = req.body;
      if (address && owner) {
        const collections = await collectionDatas.CollectionDB.find({
          filter: { address: address, owner: owner },
        });
        res.json({ data: collections });
      } else if (address) {
        const collections = await collectionDatas.CollectionDB.find({
          filter: { address: address },
        });
        res.json({ data: collections });
      } else if (owner) {
        const collections = await collectionDatas.CollectionDB.find({
          filter: { owner: owner },
        });
        res.json({ data: collections });
      }
    } catch (error) {
      console.log(error);
    }
  },
  submit: async (req: Request, res: Response) => {
    try {
      const { address, metadata, owner, royalty } = req.body;
      const check = await collectionDatas.CollectionDB.find({
        filter: { address: address },
      });
      if (check) {
        throw new Error(`${address} is already exist!`);
      }
      await collectionDatas.CollectionDB.create({
          address: address,
          metadata: metadata,
          owner: owner,
          royalty: royalty
      });
      return res.status(200).json({ message: "success" });
    } catch (error) {
      console.log(error);
    }
  },
  edit: async (req: Request, res: Response) => {
    try {
      const { address, metadata } = req.body;
      await collectionDatas.CollectionDB.update({
        filter: { address: address },
        update: {
          metadata: metadata,
        },
      });
      return res.status(200).json({ message: "success" });
    } catch (error) {
      console.log(error);
    }
  },
};
export default CollectionsController;
