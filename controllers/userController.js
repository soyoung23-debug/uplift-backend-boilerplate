import bcrypt from "bcrypt";
import User from "../models/userModel.js";
//registration
const register = async (req, res) => {
    const {name, username, password} = req.body

    const hashedPassword = await bcrypt.hash(password, 10);
//CAN DELETE NAME: AND USERNAME SINCE SAME LANG, IF INSIDE OBJECT
    await User.create({
        name: name,
        username: username,
        password: hashedPassword,
    });

    res.json({message: "Successfully registered"})
}

//log in
const login = async (req, res) => {
    const {username, password} = req.body;

    //find the username in db
    const user = await User.findOne({ username });

    if (!user) {
        res.json({error: "Invalid credentials"});
        return;
    }

    //check password 
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        res.json({error: "Invalid Credentials"});
        return;
    }

    //save to session
    req.session.userId = user._id;

    res.json ({ message: "Logged in successfully"});
};


//log out
const logout = async (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            res.json({error: error.message});
            return;
        }

        res.clearCookie("connect.sid");
        res.json({message: "Logout successful!"});
    })
}


export { register, login, logout };