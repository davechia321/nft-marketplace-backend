
import mongoose from "mongoose";
const Schema = mongoose.Schema;

const orderSchema = new Schema({
  orderid: { type: String },
  address: { type: String },
  tokenId: { type: String },
  seller: { type: String },
  fiat: { type: String },
  price: { type: Number },
  timeline: { type: Number },
  idEnded: {
    type: Boolean,
    default: false,
  },
});

const OrderModel = mongoose.model("orders", orderSchema);

export default OrderModel;
