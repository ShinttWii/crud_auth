const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const protect = require('../middleware/authMiddleware');

router.post('/register', userController.register);
router.post('/login', userController.login);
router.get('/users', protect, userController.getAll);
router.get('/users/:id', protect, userController.getOne);
router.put('/users/:id', protect, userController.update);
router.patch('/users/:id/name', protect, userController.updateName);
router.patch('/users/:id/username', protect, userController.updateUsername);
router.patch('/users/:id/email', protect, userController.updateEmail);
router.patch('/users/:id/password', protect, userController.updatePassword);
router.delete('/users/:id', protect, userController.remove);

module.exports = router;