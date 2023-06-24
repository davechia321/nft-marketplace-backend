import { Request, Response } from "express";
import platformData from "../data-access";

const NftsController = {
  search: async (req: Request, res: Response) => {
    try {
      const { address, owner } = req.body;
      var data: any = [];
      if (address && owner) {
        const nfts = await platformData.NftItemDB.find({
          filter: { address: address, owner: owner },
        });
        data = nfts;
      } else {
        if (address) {
          const nfts = await platformData.NftItemDB.find({
            filter: { address: address },
          });
          data = nfts;
        } else if (owner) {
          const nfts = await platformData.NftItemDB.find({
            filter: { owner: owner },
          });
          data = nfts;
        }
      }
      res.json(data);
    } catch (error) {
      console.log(error);
    }
  },
};

export default NftsController;
