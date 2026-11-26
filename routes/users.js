import express from 'express';
import {
    getUsers,
    getUser,
    createNewUser,
    updateUser,
    deleteUser,
} from '../controllers/users.js';

const router = express.Router();

router.get('/', getUsers);
router.get('/:id', getUser);
router.post('/create', createNewUser);
router.put('/update/:id', updateUser);
router.delete('/delete/:id', deleteUser);


export default router;