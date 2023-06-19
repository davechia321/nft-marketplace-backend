import mongoose, { mongo } from 'mongoose';
const Schema = mongoose.Schema;

const collectionSchema = new Schema({
    address:{
        type: String
    },
    metadata:{
        name:{},
        description:{}
    },
    owner:{
        type: String
    },
    royalty:{
        
    }
})

const CollectionModel = mongoose.model('collections', collectionSchema);


export default CollectionModel;