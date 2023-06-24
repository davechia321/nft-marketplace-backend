import { Response, Request, NextFunction } from "express";
import MarketplaceData from "../data-access";

const SaleHistroyController = {
  index: async (req: Request, res: Response) => {
    try {
      const { address, owner } = req.body;
      var data: any = [];
      if (address && owner) {
        const saleHistorys = await MarketplaceData.SaleHistoryDB.find({
          filter: { address: address, owner: owner },
        });
        data = saleHistorys;
      } else {
        if (address) {
          const saleHistorys = await MarketplaceData.SaleHistoryDB.find({
            filter: { address: address },
          });
          data = saleHistorys;
        } else if (owner) {
          const saleHistorys = await MarketplaceData.SaleHistoryDB.find({
            filter: { owner: owner },
          });
          data = saleHistorys;
        }
      }
      res.json(data);
    } catch (error) {
      console.log(error);
    }
  }
};
export default SaleHistroyController;
