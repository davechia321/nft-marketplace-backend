import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const userModel = new Schema({
    address:{
        type: String
    },
    avatar:{
        type: String
    },
    description:{
        type: String
    }
})

const UserModels = mongoose.model('users', userModel);

export default UserModels