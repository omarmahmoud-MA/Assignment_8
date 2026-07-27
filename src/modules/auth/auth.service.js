import bcrypt from "bcrypt";
import CryptoJS from "crypto-js";
import jwt from "jsonwebtoken";
import { TOKEN_SIGNATURE } from "../../../config/config.service.js";
import { User } from "../../DB/model/index.js";
import { SALT_ROUND, SECRET_KEY } from "../../../config/config.service.js";

export const signup = async (inputs) => {
  const checkEmail = await User.findOne({
    email: inputs.email,
  });

  if (checkEmail) {
    throw new Error("Email already exists");
  }

  inputs.password = bcrypt.hashSync(inputs.password, Number(SALT_ROUND));
  console.log("SECRET_KEY =", SECRET_KEY);
  inputs.phone = CryptoJS.AES.encrypt(inputs.phone, SECRET_KEY).toString();

  const result = await User.create(inputs);

  return result;
};
export const login = async (inputs) => {
  const user = await User.findOne({
    email: inputs.email,
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const match = bcrypt.compareSync(inputs.password, user.password);

  if (!match) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    {
      userId: user._id,
    },

    TOKEN_SIGNATURE,

    {
      expiresIn: "1h",
    },
  );

  return token;
};
