import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    // authorization
    const authHearder = req.headers.authorization
    if (!authHearder) return res.status(401).json({ message: `Token required` });
    const token = authHearder.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token invalid or expried' });
    }
}
export default authMiddleware;