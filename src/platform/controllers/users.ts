import { Response, Request, NextFunction } from "express";
import platformData from "../data-access";
const ipfsAPI = require("ipfs-api");
const ipfs = ipfsAPI(process.env.IPFS_HOST, process.env.IPFS_PORT, {
  protocol: process.env.IPFS_OPT,
});

const UserController = {
  search: async (req: Request, res: Response) => {
    try {
      const { address } = req.body;
      var data: any = [];
      if (address) {
        const users = await platformData.UserDB.find({
          filter: { address: address },
        });
        data = users;
      } else {
        const users = await platformData.UserDB.find({ filter: {} });
        data = users;
      }
      res.json(data);
    } catch (error) {
      console.log(error);
    }
  },
  edit: async (req: any, res: Response) => {
    const { address, description } = req.body;
    const user = await platformData.UserDB.findOne({
      filter: { address: address },
    });
    if (user) {
      let [logoResult] = await ipfs.files.add(req.files.logoImage.data);

      var avatar = process.env.IPFS_BASEURL_1 + logoResult.hash;
      
      if (avatar) {
        await platformData.UserDB.update({
          filter: { address: address },
          update: { avatar: avatar },
        });
      } else if (description) {
        await platformData.UserDB.update({
          filter: { address: address },
          update: { avatar: avatar },
        });
      }
    }

    return;
  },
};
export default UserController;
