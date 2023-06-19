import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const historySchema = new Schema({
    address:{
        type: String
    },
    tokenId:{
        type: String
    },
    price:{
        type: Number
    },
    from:{
        type: String
    },
    to:{
        type: String
    }
}, {
    timestamps: true
});

const SaleHistoryModels = mongoose.model('SaleHistorys', historySchema);

export default SaleHistoryModels