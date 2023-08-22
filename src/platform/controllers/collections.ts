import { Response, Request, NextFunction } from "express";
import platformData from "../data-access";
const ipfsAPI = require("ipfs-api");
const ipfs = ipfsAPI(process.env.IPFS_HOST, process.env.IPFS_PORT, {
  protocol: process.env.IPFS_OPT,
});

const CollectionsController = {
  search: async (req: Request, res: Response) => {
    try {
      console.log('search_collection');
      const { address, owner, slice } = req.body;
      var data: any = [];
      if (address && owner) {
        const collections = await platformData.CollectionDB.find({
          filter: { address: address, owner: owner },
        });
        data = collections;
      } else {
        if (address) {
          const collections = await platformData.CollectionDB.find({
            filter: { address: address },
          });
          data = collections;
        } else if (owner) {
          const collections = await platformData.CollectionDB.find({
            filter: { owner: owner },
          });
          data = collections;
        }
      }
      res.json(data);
    } catch (error) {
      console.log(error);
    }
  },
  submit: async (req: any, res: Response) => {
    try {
      const { address, name, description, owner, royalty } = req.body;
      console.log("submit", req.body);
      const check = await platformData.CollectionDB.findOne({
        filter: { address: address },
      });
      if (check) {
        throw new Error(`${address} is already exist!`);
      }
      let [logoResult] = await ipfs.files.add(req.files.logoImage.data);
      let [bannerResult] = await ipfs.files.add(req.files.bannerImage.data);

      var image = process.env.IPFS_BASEURL_1 + logoResult.hash;
      var coverimage = process.env.IPFS_BASEURL_1 + bannerResult.hash;

      await platformData.CollectionDB.create({
        address: address,
        name: name,
        description: description,
        image: image,
        covermage: coverimage,
        owner: owner,
        royalty: royalty,
      });
      return res.status(200).json({ message: "success" });
    } catch (error) {
      console.log(error);
    }
  },
  edit: async (req: any, res: Response) => {
    try {
      const { address, name, description, royalty } = req.body;
      const collection = await platformData.CollectionDB.findOne({
        filter: { address: address },
      });
      let [logoResult] = await ipfs.files.add(req.files.logoImage.data);
      let [bannerResult] = await ipfs.files.add(req.files.bannerImage.data);

      var image = process.env.IPFS_BASEURL_1 + logoResult.hash;
      var coverimage = process.env.IPFS_BASEURL_1 + bannerResult.hash;

      if (collection) {
        await platformData.CollectionDB.update({
          filter: { address: address },
          update: {
            name: name,
            description: description,
            image: image,
            covermage: coverimage,
            royalty: royalty,
          },
        });
        return res.status(200).json({ message: "success" });
      }
      return;
    } catch (error) {
      console.log(error);
    }
  },
};
export default CollectionsController;
