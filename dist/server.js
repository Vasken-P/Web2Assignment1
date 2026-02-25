import { createServer, IncomingMessage, ServerResponse } from "http";
import * as model from "./models/aquariumModelMongoDb.js";
import { DatabaseError } from "./models/DatabaseError.js";
import { InvalidInputError } from "./models/InvalidInputError.js";
let initialized = model.initialize("aquarium_db", false);
const port = 1339;
/**
 *
 * @param tankName name of fishtank to be added
 * @param fish name of fish in tank
 * @param decoration type of special decoration in tank
 * @param tankSize size of tank in gallons
 * @returns string confirming suxxess of operation
 */
async function handleAddAquarium(tankName, fish, decoration, tankSize) {
    try {
        let aquarium = {
            tankName: tankName,
            fish: fish,
            decoration: decoration,
            tankSize: tankSize,
        };
        let result = await model.addAquarium(aquarium);
        return "\nsuccess, added " + result.tankName;
    }
    catch (err) {
        if (err instanceof DatabaseError) {
            console.error("database error : " + err.message);
            return "\nNo Good, database error";
        }
        else if (err instanceof InvalidInputError) {
            console.warn("invalid input " + err.message);
            return "\nNo Good, attributes given are invalid";
        }
        else {
            console.error("unexpected error while using addaquarium");
            return "\nNo Good, cannot add aquarium since unexpected error occurred";
        }
    }
}
/**
 * handles reading db for a fishtank
 * @param name name of fishtank we are looking for
 * @returns string confirming operation success
 */
async function handleReadAquarium(name) {
    try {
        let result = await model.ReadAquarium(name);
        return "\nsuccess, found " + name;
    }
    catch (err) {
        if (err instanceof DatabaseError) {
            console.error("database error: " + err.message);
            return "\nDatabase error, provided name is invalid";
        }
        else if (err instanceof InvalidInputError) {
            console.warn("invalid input: " + err.message);
            return "\nNo Good, provided name is invalid";
        }
        else {
            console.error("unexpected error while using readaquarium");
            return "\nNo Good, reading aquarium failed due to an unexpected error";
        }
    }
}
/**
 * handles reading db for a fishtank
 * @param name name of fishtank we are looking for
 * @returns string confirming operation success
 */
async function handleReadAllAquariums(response) {
    try {
        let result = await model.ReadAllAquariums();
        result.forEach((item) => {
            response.write(item.tankName);
        });
        return "\nsuccess, found list";
    }
    catch (err) {
        if (err instanceof DatabaseError) {
            console.error("database error: " + err.message);
            return "\nDatabase error, database is empty";
        }
        else if (err instanceof InvalidInputError) {
            console.warn("invalid input: " + err.message);
            return "\nNo Good, provided name is invalid";
        }
        else {
            console.error("unexpected error while using readallaquariums");
            return "\nNo Good, reading aquarium failed due to an unexpected error";
        }
    }
}
/**
 * handles updating an existing aquarium
 * @param ogtankName old aquarium name
 * @param ogfish old aquarium fish name
 * @param ogdecoration old aquarium decoration
 * @param ogtankSize old aquarium gallon capacity
 * @param newtankName new aquarium name
 * @param newfish new aquarium fish name
 * @param newdecoration new aquarium decoration
 * @param newtankSize new aquarium gallon capacity
 * @returns string confirming operation success
 */
async function handleUpdatePokemon(ogtankName, ogfish, ogdecoration, ogtankSize, newtankName, newfish, newdecoration, newtankSize) {
    try {
        let ogAquarium = {
            tankName: ogtankName,
            fish: ogfish,
            decoration: ogdecoration,
            tankSize: ogtankSize,
        };
        let newAquarium = {
            tankName: newtankName,
            fish: newfish,
            decoration: newdecoration,
            tankSize: newtankSize,
        };
        await model.updateAquarium(ogAquarium, newAquarium);
        return ("\nsuccess, replaced " +
            ogAquarium.tankName +
            " with " +
            newAquarium.tankName);
    }
    catch (err) {
        if (err instanceof DatabaseError) {
            console.error("database error: " + err.message);
            return "\nDatabase error, replacing the aquatium failed";
        }
        else if (err instanceof InvalidInputError) {
            console.warn("invalid input: " + err.message);
            return "\nNo Good, replacing the aquarium failed";
        }
        else {
            console.error("unexpected error while using updateaquarium");
            return "\nNo Good, replacing the aquarium failed due to an unexpected error";
        }
    }
}
/**
 * handles calling the deletepokemon function
 * @param {string} name name of pokemon to be deleted
 * @param {string} type name of pokemon to be deleted
 * @returns short messaging confirming the success or failure of the operation
 */
async function handleDeleteAquarium(obsoletetankName, obsoletefish, obsoletedecoration, obsoletetankSize) {
    try {
        let obsoleteaquarium = {
            tankName: obsoletetankName,
            fish: obsoletefish,
            decoration: obsoletedecoration,
            tankSize: obsoletetankSize,
        };
        await model.deleteAquarium(obsoleteaquarium);
        return "\nsuccess, deleted " + obsoleteaquarium.tankName;
    }
    catch (err) {
        if (err instanceof DatabaseError) {
            console.error("database error: " + err.message);
            return "\nDatabase error, tank could not be deleted";
        }
        else if (err instanceof InvalidInputError) {
            console.warn("invalid input" + err.message);
            return "\nNo Good, tank could not be deleted";
        }
        else {
            console.error("unexpected error while using deleteaquarium");
            return "\nNo Good, tank could not be deleted due to an unexpected error";
        }
    }
}
createServer(async function (request, response) {
    await initialized;
    response.writeHead(200, { "Content-Type": "text/plain" });
    // await model.addAquarium({
    //   tankName: "TankA",
    //   fish: "GoldFish",
    //   decoration: "Chest",
    //   tankSize: 30,
    // });
    response.end("Hello World <Vasken>");
}).listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
//# sourceMappingURL=server.js.map