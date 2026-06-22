import express from 'express';
import { UserController } from './user.controller';
import { addInstructor, addStudent, editProfile, editStudent } from './user.validator';
import { validate } from 'express-validation';

const router = express.Router();

router.put('/editProfile', validate(editProfile, { context: true }), UserController.editProfile);
router.post('/addStudent', validate(addStudent, { context: true }), UserController.addUser);
router.post('/addInstructor', validate(addInstructor, { context: true }), UserController.addUser);
router.get('/students', UserController.getUsers);
router.get('/user/:phone', UserController.getUserByPhone);
router.put('/editUser/:phone', validate(editStudent, { context: true }), UserController.editProfile);
router.delete('/user/:phone', UserController.deleteUser);

export default router;
