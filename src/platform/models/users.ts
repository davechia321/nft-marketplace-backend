import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const userModel = new Schema({
    address: {
        type: String
    },
    metadata: {
        username: {
            type: String
        },
        avatar: {
            type: String
        },
        bannerimage: {
            type: String
        },
        description: {
            type: String
        }
    }
})

const UserModel = mongoose.model('users', userModel);

const User = {
    UserModel
}

export default UserModel