import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { generateKeyPairSync } from 'crypto';
import { join } from 'path';

const CERT_DIR = 'cert';

if (!existsSync(CERT_DIR)) {
  mkdirSync(CERT_DIR, { recursive: true });
}

const { publicKey, privateKey } = generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: 'spki',  // RSA-specific, matches openssl default PEM
    format: 'pem'
  },
  privateKeyEncoding: {
    type: 'pkcs8',
    format: 'pem'
  }
});

writeFileSync(join(CERT_DIR, 'private_key.pem'), privateKey);
writeFileSync(join(CERT_DIR, 'public_key.pem'), publicKey);

console.log(`Keys generated in ./${CERT_DIR}/`);