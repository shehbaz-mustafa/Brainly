
import mongoose,{ model, Schema} from "mongoose";

mongoose.connect("mongodb+srv://shehbaz_mustafa:second_brain@brainly.f0ryzn5.mongodb.net/?appName=Brainly")

const UserSchema = new Schema ({
    username: { type: String, unique: true },
    password: String
})

export const UserModel = model("User", UserSchema);

const ContentSchema = new Schema ({
    title: String,
    link: String,
    type: { type: String, required: true },
    tags: [{type: mongoose.Types.ObjectId, ref: 'Tag'}],
    userId: {type: mongoose.Types.ObjectId, ref: 'User' , required: true }
})

export const ContentModel = model("Content", ContentSchema);