import platformData from "../../platform/data-access";
import { blockchainHandler } from "./handleEvent";
import collections from "./json/collections.json";

const tempCollectionDB = async () => {
  try {
    await platformData.CollectionDB.dropDB();

    for (let i = 0; i < collections.length; i++) {
      const collection: CollectionDataObject = collections[i];
      await platformData.CollectionDB.create(collection);
    }

    return null;
  } catch (err) {
    console.log(err.message);
    return null;
  }
};

export const initHandler = async () => {
  // temp collection db
  await tempCollectionDB();

  // blockchain handler
  blockchainHandler();
};
