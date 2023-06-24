import SaledbController from "./saledb";
import SaleHistroyController from "./salehistory";

const marketplaceController = {
    SaleSearch: SaledbController.index,
    SaleHistorySearch: SaleHistroyController.index
}

export default marketplaceController