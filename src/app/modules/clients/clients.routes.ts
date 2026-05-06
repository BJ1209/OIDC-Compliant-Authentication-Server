import { Router } from 'express';
import * as controllers from './clients.controllers.js';
import { validate } from '../../common/middleware/validate.middleware.js';
import RegisterClientDTO from './dto/RegisterClient.dto.js';
import { authenticate, authorize } from '../auth/auth.middleware.js';
import { upload } from '../../common/middleware/multer.middleware.js';

const router = Router();

router.get(
  "/register",
  controllers.showClientRegistrationPage
);

router.post(
  "/register",
  authenticate,
  authorize(["admin", "developer"]),
  upload.single("icon"),
  validate(RegisterClientDTO),
  controllers.registerClient
);

router.get("/:clientId", controllers.getClientInformation);

export default router;