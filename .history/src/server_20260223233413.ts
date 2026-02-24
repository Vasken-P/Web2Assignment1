import { createServer, IncomingMessage, ServerResponse } from "http";
import * as model from "./models/aquariumModelMongoDb.js";
import { DatabaseError } from "./models/DatabaseError.js";
import { InvalidInputError } from "./models/InvalidInputError.js";
let initialized = model.initialize();

const port: number = 1339;

/**
 * 
 * @param tankName name of fishtank to be added
 * @param fish name of fish in tank
 * @param decoration type of special decoration in tank
 * @param tankSize size of tank in gallons
 * @returns string confirming suxxess of operation
 */
async function handleaddaquarium(
  tankName: string,
  fish: string,
  decoration: string,
  tankSize: number,
): Promise<string> {
  try {
    let aquarium = {
      tankName: tankName,
      fish: fish,
      decoration: decoration,
      tankSize: tankSize,
    };
    let result = await model.addAquarium(aquarium);
    return "\nsuccess, added " + result.tankName;
  } catch (err) {
    if (err instanceof DatabaseError) {
      console.error("database error : " + err.message);
      return "\nNo Good, database error";
    } else if (err instanceof InvalidInputError) {
      console.warn("invalid input " + err.message);
      return "\nNo Good, attributes given are invalid";
    } else {
      console.error("unexpected error");
      return "\nNo Good, cannot add aquarium since unexpected error occurred";
    }
  }
}

async function handleReadPokemon(name: string):Promise<string> {
  try {
    let result = await model.ReadAquarium(name);
    return "\nsuccess, found " + name;
  } catch (err) {
    if (err instanceof DatabaseError) {
      console.error("database error: " + err.message);
      return "\nDatabase error, provided name is invalid";
    } else if (err instanceof InvalidInputError) {
      console.warn("invalid input: " + err.message);
      return "\nNo Good, provided name is invalid";
    } else {
      console.error("unexpected error");
      return "\nNo Good, reading pokemon failed due to an unexpected error";
    }
  }
}
createServer(async function (
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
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
