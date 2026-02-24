import { createServer, IncomingMessage, ServerResponse } from "http";
import * as model from "./models/aquariumModelMongoDb.js";
let initialized = model.initialize();
const port = 1339;
createServer(async function (request, response) {
    response.writeHead(200, { "Content-Type": "text/plain" });
    await initialized;
    await model.addAquarium({
        tankName: "TankA",
        fish: "GoldFish",
        decoration: "Chest",
        tankSize: 30,
    });
    response.end("Hello World <Vasken>");
}).listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
//# sourceMappingURL=server.js.map