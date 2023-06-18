import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const nftItemsSchema = new Schema({
    address:{
        type: String
    },
    tokenId:{
        type: String
    },
    owner:{
        type: String
    },
    metaData:{
        name: {},
        decription:{},
        date:{},
        
    },
    isOnSale:{
        type: Boolean,
        default: false
    }
});

const NftItemsModels = mongoose.model('nftItems', nftItemsSchema);

export default NftItemsModels;