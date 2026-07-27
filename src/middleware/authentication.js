import jwt from "jsonwebtoken";
import { TOKEN_SIGNATURE } from "../../config/config.service.js";

export const authentication = (req, res, next) => {
    const { authorization } = req.headers;

    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);

    req.user = decoded;

    next();
};