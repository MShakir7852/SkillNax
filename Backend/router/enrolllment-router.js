const express=require('express');
const Enrollment_Controller=require('../Controller/Enrollment-controller')


const router=express.Router()
router.post('/Enrollment',Enrollment_Controller.Enrollment);
router.get('/getEnrollment',Enrollment_Controller.getEnrollment);
router.get('/getsingleEnrollment/:id',Enrollment_Controller.getsingleEnrollment);
router.put('/updateEnrollment/:id',Enrollment_Controller.updateEnrollment);
router.delete('/deleteEnrollment/:id',Enrollment_Controller.deleteEnrollment);
router.get('/totalEnrollment',Enrollment_Controller.countEnrollment);



module.exports=router;