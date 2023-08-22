import mongoose from "mongoose";
const Schema = mongoose.Schema;

const collectionSchema = new Schema({
  address: {
    type: String,
  },
  name: {
    type: String,
  },
  category: {
    type: String,
  },
  covermage: {
    type: String,
  },
  description: {
    type: String,
  },
  owner: {
    type: String,
  },
  royalty: {
    type: Number
  },
});

const CollectionModel = mongoose.model("collections", collectionSchema);

export default CollectionModel;
