import jwt from "jsonwebtoken";

const createTokenAndSaveCookie = (userId, res) => {
    const token = jwt.sign({ userId }, process.env.JWT_TOKEN, {
        expiresIn: "5d",
    });

    res.cookie("jwt", token, {
        httpOnly: true,
        secure: false, // ❗ Set to false in dev (true only on HTTPS)
        sameSite: "Lax", // 'Strict' blocks in some cases; Lax works better
        maxAge: 5 * 24 * 60 * 60 * 1000,
    });
};

export default createTokenAndSaveCookie;