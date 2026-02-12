














import Express from 'express';
import { hash, compare } from 'bcryptjs';
import { UserModel } from '../Models/UserModel.js';
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import { verifyToken } from "../middlewares/verifyToken.js";
export const userApp = Express.Router();

// User API Routes
// 1. get/ users
// 2. post / users (create user)
// 3. get / users/:id
// 4. put / users/:id (update user)
// 5. delete / users/:id

userApp.get('/users', async (req, res) => {
    const users = await UserModel.find();
    res.status(200).json({ message: "All Users", payload: users });
});

userApp.post('/users', async (req, res) => {
    let newUser = req.body;
    let hashedPassword = await hash(newUser.password, 12);
    newUser.password = hashedPassword;
    let newUserDoc = new UserModel(newUser);
    await newUserDoc.save();
    res.status(201).json({ message: "User Created", payload: newUserDoc });
});

userApp.post('/auth', async (req, res) => {
    let userCred = req.body;
    let userOfDB = await UserModel.findOne({ username: userCred.username });
    if (userOfDB === null) {
        return res.status(404).json({ message: "Invalid Username" });
    }
    let status = await compare(userCred.password, userOfDB.password);
    if (status === false) {
        return res.status(404).json({ message: "Invalid Password" });
    }
    let signedToken = jwt.sign({ username: userOfDB.username }, 'secret', { expiresIn: "10d" });
    res.cookie('tokn', signedToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    });
    res.status(200).json({ message: "login success", token: signedToken });
});

userApp.get('/users/:id', async (req, res) => {
    let objId = req.params.id;
    let userObj = await UserModel.findById(objId);
    res.status(200).json({ message: "user", payload: userObj });
});

userApp.put('/users/:id', async (req, res) => {
    let objId = req.params.id;
    let modifiedUser = req.body;
    let updatedUser = await UserModel.findByIdAndUpdate(objId, { $set: { ...modifiedUser } }, { new: true });
    res.status(200).json({ message: "User Updated", payload: updatedUser });
});

userApp.delete("/users/:id", async (req, res) => {
    let objId = req.params.id;
    let deleteUser = await UserModel.findByIdAndDelete(objId);
    res.status(200).json({ message: "User Removed", payload: deleteUser });
});

userApp.get("/test", verifyToken, (req, res, next) => {
    res.json({ message: "test route" });
});