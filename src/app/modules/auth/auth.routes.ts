import { Router } from 'express';
import * as authControllers from './auth.controllers.js';
import { validate } from '../../common/middleware/validate.middleware.js';
import SignUpDTO from './dto/signup.dto.js';
import SignInDTO from './dto/signIn.dto.js';
import VerifyEmailDTO from './dto/verifyEmail.dto.js';
import ResendVerificationEmailDTO from './dto/resendVerificationEmail.dto.js';

const router = Router();

router.get("/authenticate", authControllers.showAuthenticatePage);
router.post("/authenticate", validate(SignInDTO), authControllers.signIn);

router.get("/signup", authControllers.showSignUpPage);
router.post("/signup", validate(SignUpDTO), authControllers.signUp);
router.post("/resend-verification-email", validate(ResendVerificationEmailDTO), authControllers.resendVerificationEmail);
router.post("/verify-email", validate(VerifyEmailDTO), authControllers.verifyEmail);


router.get("/userinfo", authControllers.userInfo);

export default router;