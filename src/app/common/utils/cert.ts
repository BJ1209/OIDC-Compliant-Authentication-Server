import fs from 'node:fs';
import path from 'node:path';

export const PRIVATE_KEY = fs.readFileSync(path.resolve("cert/private_key.pem"));
export const PUBLIC_KEY = fs.readFileSync(path.resolve("cert/public_key.pem"));