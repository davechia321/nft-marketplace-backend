import mongoose from "mongoose";
const Schema = mongoose.Schema;

const bidSchema = new Schema({
  id: { type: String },
  bidder: { type: String },
  address: { type: String },
  tokenId: { type: String },
  price: { type: Number },
  timeline: { type: Number },
  accept: { type: Boolean, default: false },
});

const BidModel = mongoose.model("bids", bidSchema);

export default BidModel;
