import blockChainModels from "../models";
import { makeBlockChainDB } from "./blockChain";

const BlockNumDB = makeBlockChainDB(blockChainModels.BlockNumber, 'blockNum');
const TxHistorysDB = makeBlockChainDB(blockChainModels.TxHistorys, 'txHistorys');

const blockChainDatas = {
  BlockNumDB,
  TxHistorysDB
}

export default blockChainDatas;