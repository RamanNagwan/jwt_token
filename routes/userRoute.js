import express from 'express';
import { getUsers, getUser, add, login, logout } from '../controllers/userController.js';
import authMiddleware from '../middleware/authMiddleware.js'

const route = express.Router();

route.get('/', authMiddleware, getUsers);
route.get('/:id', authMiddleware, getUser);
route.post('/add', add);
route.post('/login', login)
route.get('/logout', logout)

export default route;