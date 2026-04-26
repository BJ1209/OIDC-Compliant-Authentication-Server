import { Router } from 'express';
import * as openIdControllers from './oidc.controllers.js';

const router = Router();

router.get("/.well-known/openid-configuration", openIdControllers.openIdConfig);
router.get("/.well-known/jwks.json", openIdControllers.publicKeys);

export default router;