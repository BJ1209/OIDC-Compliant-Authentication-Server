import Imagekit from '@imagekit/nodejs';
import { env } from '../../../env.js';

const ImageKitClient = new Imagekit({
  privateKey: env.IMAGEKIT_PRIVATE_KEY,
});

export default ImageKitClient;