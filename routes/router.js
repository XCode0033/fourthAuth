import {Router} from 'express';
import passport from '../config/passport.js';
import { callbackController, homepageController, verifyToken, profileController, profileData} from '../controllers/controllers.js';

const router = Router();


router.get('/', homepageController)
router.get(
    "/auth/google",
    passport.authenticate("google", {scope: ['profile', 'email'], session: false})

)

router.get(
    '/auth/google/callback',
    passport.authenticate("google", {session: false, failureRedirect: '/login'}),
    callbackController
)


router.get('/profile', profileController)
router.get('/profile-data', verifyToken, profileData)



export default router;