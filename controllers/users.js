import User from '../models/users.js';
import { generateTokens } from '../utils/generateTokens.js';

// Get all users
export const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get one user
export const getUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);

        if (!user) return res.status(404).send('User not found');
        res.json(user);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Create user
export const createNewUser = async (req, res) => {
    try {
        const user = new User(req.body);
        const saved = await user.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Update user
export const updateUser = async (req, res) => {
    const { id } = req.params;
    try {
        const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedUser) {
            return res.status(404).send(`User with id ${id} doesn't exist`);
        }
        res.json(updatedUser);
    } catch (err) {
        res.status(500).send('Server error');
    }
};

// Delete user
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) return res.status(404).send(`User with id ${id} doesn't exist`);
        res.send(`User with id ${id} is deleted`);
    } catch (err) {
        res.status(500).send('Server error');
    }
};


