import platformModels from "../models";
import Collection from "./collections";
import NftItem from "./nfts";
import User from "./users";

const CollectionDB = Collection(platformModels.CollectionModel);
const NftItemDB = NftItem(platformModels.NftItemsModel);
const UserDB = User(platformModels.UserModel);

const platformData = {
    CollectionDB,
    NftItemDB,
    UserDB
}

export default platformData