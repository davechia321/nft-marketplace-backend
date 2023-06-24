import MarketplaceModels from "../models";
import { OrderData } from "./order";
import { BidData } from "./bid";

import {SaleHistoryData} from "./salehistory";

const OrderDB = OrderData(MarketplaceModels.OrderModel);
const SaleHistoryDB = SaleHistoryData(MarketplaceModels.SaleHistoryModel);
const BidDB = BidData(MarketplaceModels.BidModel);

const MarketplaceData = {
    BidDB,
    OrderDB,
    SaleHistoryDB
}
export default MarketplaceData
