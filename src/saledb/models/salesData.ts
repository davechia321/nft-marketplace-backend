import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const db = new Schema({
    address:{
        type: String
    },
    tokenId:{
        type: String
    },
    salesData:{

    },
    bidData:{

    },
    idEnded:{
        type: Boolean,
        default: false
    }
})

const SalesDataModels = mongoose.model('salesData', db);

export default SalesDataModels