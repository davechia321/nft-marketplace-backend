import CollectionsController from "./collections";
import NftsController from "./nfts";
import UserController from "./users";

const platformController = {
    NftSearch: NftsController.search,
    UserSearch: UserController.search,
    CollectionSearch: CollectionsController.search,
    SubmitCollection: CollectionsController.submit,
    EditCollection: CollectionsController.edit,
    EditProfile: UserController.edit
}

export default platformController