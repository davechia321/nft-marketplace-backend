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

const UserModel = mongoose.model('users', userModel);

const User = {
    UserModel
}

export default UserModel