import mongoose from "mongoose";
const Schema = mongoose.Schema;

const blockNumber = new Schema(
  {
    index: String,
    latestBlock: Number,
  },
  { timestamps: true }
);

const txHistory = new Schema(
  {
    event: String,
    contract: String,
    account: String,
    address: String,
    hash: String,
  },
  { timestamps: true }
);

const BlockNumber = mongoose.model("blockNum", blockNumber);
const TxHistorys = mongoose.model("txHistorys", txHistory);

export { BlockNumber, TxHistorys };
