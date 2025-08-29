import User from "../models/userModel.js";

// ============================== Register user ==============================
export const registerUser = async (req, res) => {
    try {
        const { name, email, phone, password, street, city, district, state, pincode, gender } = req.body;

        if (
            !name || !email || !phone || !password ||
            !street || !city || !district || !state || !pincode || !gender
        ) {
            return res.status(400).json({ error: "Mandatory field is missing" });
        }

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(422).json({ error: "User already exists" });
        }

        const user = new User({
            name, email, phone, password, street, city, district, state, pincode, gender,
        });

        const created = await user.save();

        return res.status(201).json({
            message: "User registered successfully",
            createdUser: created,
            token: user.generateToken?.(),
            userId: user._id.toString(),
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
};

// ================================ Login user ===============================
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Please fill all the fields" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(422).json({ error: "Invalid email or password" });
        }

        if (user.password !== password) {
            return res.status(422).json({ error: "Invalid email or password" });
        }

        return res.status(200).json({
            message: "Login successful",
            token: user.generateToken?.(),
            userId: user._id.toString(),
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
};
