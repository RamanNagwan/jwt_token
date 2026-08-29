import bcrypt from 'bcrypt';
import User from '../model/userModel.js';
import jwt from 'jsonwebtoken';


export const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        if (!users) {
            res.status(404).json({ message: `Users not found` });
        }
        res.status(200).json(users);
    } catch (err) {
        res.status(404).json({ message: `Something wrong ${err}` });
    }
}

export const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: `User not found` })
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ message: `Something wrong : ${err}` })
    }
}

export const add = async (req, res) => {

    let { name, email, password } = req.body;
    bcrypt.hash(password, 10)
        .then((hashedPassword) => {
            const user = new User({
                name,
                email,
                password: hashedPassword
            })
            return user.save();
        }).then((user) => {
            res.status(200).json({
                id: user._id,
                email: user.email,
                name: user.name
            });
        }).catch((err) => {
            res.status(500).json({ message: `Internal server error :${err}` })
        })
}

export const login = (req, res) => {
    const { email, password } = req.body
    User.findOne({ email })
        .then((user) => {
            if (!user) return res.status(401).json({ message: `account not found` })
            return bcrypt.compare(password, user.password)
                .then((isMatch) => {
                    if (!isMatch) return res.status(401).json({ message: 'password not matched' });
                    const token = jwt.sign({
                        userId: user._id,
                        email: user.email
                    },
                        process.env.JWT_SECRET,
                        {
                            expiresIn: "1h"
                        }
                    )
                    res.status(200).json({ message: 'Login successfull', token });
                })
        }).catch((err) => {
            res.status(500).json({ message: err.message })
        })
}

export const logout = (req, res) => {
    try {
        res.status(200).json({message:`User logout successsfully`});
    } catch (err) {
        res.status(500).json({ message: `Internal server error :${err}` });
    }
}