const express=require('express')
const controller=require('../Controller/user-controller')

const router=express.Router()

router.post('/Signup', controller.Signup);
router.get('/getSignup', controller.getSignup);
router.put('/editUser/:id', controller.editUser);
router.get('/getSignalUser/:id', controller.getSignalUser);
router.delete('/deleteUser/:id', controller.deleteUser);
router.get('/totalUsers', controller.totalUsers);
router.post('/login', controller.login);

module.exports = router;