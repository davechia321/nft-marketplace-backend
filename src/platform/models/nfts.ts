import mongoose from "mongoose";
const Schema = mongoose.Schema;

const metadata = new Schema({
    name:{type: String},
    description:{type: String},
    image:{type: String},
    backgound_color:{type: String},
    external_url:{type: String},
    attributes: [],
    animation_url:{type: String},
    youtube_url:{type: String},
})

const nftItemsSchema = new Schema({
  address: {
    type: String,
  },
  tokenId: {
    type: String,
  },
  metadata: {
    name:{type: String},
    description:{type: String},
    image:{type: String},
    backgound_color:{type: String},
    external_url:{type: String},
    attributes: [],
    animation_url:{type: String},
    youtube_url:{type: String},
  },
  owner: {
    type: String,
  },
  isOnSale: {
    type: Boolean,
    default: false,
  },
});

const NftItemsModel = mongoose.model("nftItems", nftItemsSchema);

export default NftItemsModel;
