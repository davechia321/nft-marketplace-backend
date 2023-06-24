import MarketplaceData from "../data-access";
import { Response, Request, NextFunction } from "express";

const SaledbController = {
  index: async (req: Request, res: Response) => {
    try {
      const { address, owner } = req.body;
      var data: any = [];
      if (address && owner) {
        const sales = await 
      MarketplaceData.OrderDB.find({
          filter: { address: address, owner: owner },
        });
        data = sales;
      } else {
        if (address) {
          const sales = await 
        MarketplaceData.OrderDB.find({
            filter: { address: address },
          });
          data = sales;
        } else if (owner) {
          const sales = await 
        MarketplaceData.OrderDB.find({
            filter: { owner: owner },
          });
          data = sales;
        }
      }
      res.json(data);
    } catch (error) {
      console.log(error);
    }
  }
};
export default SaledbController;
