import http from 'node:http';
import { env } from './env.js';
import { createApp } from './app/index.js';

function main() {
  try {
    const server = http.createServer(createApp());
    const PORT = +env.PORT;

    server.listen(PORT, () => {
      console.log(`HTTP Server running at port: ${PORT}`);
    });
  } catch (error) {
    console.log("Error starting server", error);
    throw error;
  }
}

main();