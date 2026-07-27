import { User } from "../../DB/model/index.js";

export const profile = async (id) => {
    return await User.findById(id);
};

export const updateUser = async (userId, inputs) => {

    delete inputs.password;

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    if (inputs.email) {

        const emailExist = await User.findOne({
            email: inputs.email,
            _id: { $ne: userId }
        });

        if (emailExist) {
            throw new Error("Email already exists");
        }
    }

    const result = await User.findByIdAndUpdate(
        userId,
        inputs,
        {
            new: true
        }
    );

    return result;
};
export const deleteUser = async (userId) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    await User.findByIdAndDelete(userId);

    return;
};

export const getProfile = async (userId) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
};