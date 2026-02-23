import { createServer, IncomingMessage, ServerResponse } from 'http';
import * as model from "./models/pokemonModelMongoDb.js"; 
let initialized = model.initialize();

const port : number = 1339;

createServer(async function (request: IncomingMessage, response: ServerResponse) : Promise<void> {
    response.writeHead(200, { 'Content-Type': 'text/plain' });

    await initialized;

    response.end('Hello World <Vasken>');
}).listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});



