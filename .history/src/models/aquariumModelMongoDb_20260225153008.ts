import { MongoError, Db, MongoClient, Collection } from "mongodb";
import type { Document } from "mongodb";
import { isValid } from "./validateUtils.js";

import { DatabaseError } from "./DatabaseError.js";
import { InvalidInputError } from "./InvalidInputError.js";
import _default from "validator";

let client: MongoClient;
let aquariumsCollection: Collection<Aquarium> | undefined;

// interface complexAquarium {
//   tank_name: string;
//   fishes: {
//     name: string;
//     species: string;
//   }[];
//   decoration: {
//     name: string;
//     color: string;
//   };
//   water_filter: string;

//   tank_size: number;
//   tank_quality: number;

//   ph_level: number;
//   co2_level: number;
//   temperature: number;

//   light_type: string;
//   nitrate_concentration: number;
//   water_changes: number;
// }
interface Aquarium {
  tankName: string;
  fish: string;
  decoration: string;
  tankSize: number;
}
/**
 * Connect up to the online MongoDb database with the name stored in dbName
 */
async function initialize(dbName: string, resetFlag: boolean): Promise<void> {
  try {
    const url = `${process.env.URL_PRE}${process.env.MONGODB_PWD}${process.env.URL_POST}`;
    client = new MongoClient(url); // store connected client for use while the app is running

    await client.connect();
    console.log("Connected to MongoDb");

    const db = client.db(dbName);

    // Check to see if the pokemons collection exists
    let collectionCursor = db.listCollections({ name: "aquariums" });
    let collectionArray = await collectionCursor.toArray();

    if (resetFlag && collectionArray.length > 0) {
      await db.collection("aquariums").drop();
    }

    if (collectionArray.length == 0) {
      // collation specifying case-insensitive collection
      const collation = { locale: "en", strength: 1 };
      // No match was found, so create new collection
      await db.createCollection("pokemons", { collation: collation });
    }
    aquariumsCollection = db.collection<Aquarium>("aquariums"); // convenient access to collection
  } catch (err) {
    if (err instanceof MongoError) {
      console.error("MongoDB connection failed:", err.message);
    } else {
      console.error("Unexpected error:", err);
    }
  }
}

/**
 * adds aquarium to database
 * @param inputAquarium aquarium object to be added
 * @throws DatabaseError when the operation fails
 * @throws InvalidInputError when the user inputs the worg aquarium
 * @returns returns valid aquarium that was added
 */
async function addAquarium(inputAquarium: Aquarium): Promise<Aquarium> {
  if (!aquariumsCollection) throw new DatabaseError("Database does not exist");
  try {
    let result = null;
    let aquarium: Aquarium;

    if (
      isValid(
        inputAquarium.tankName,
        inputAquarium.fish,
        inputAquarium.decoration,
        inputAquarium.tankSize,
      )
    ) {
      aquarium = {
        tankName: inputAquarium.tankName,
        fish: inputAquarium.fish,
        decoration: inputAquarium.decoration,
        tankSize: inputAquarium.tankSize,
      };
      result = await aquariumsCollection.insertOne(aquarium);
      console.log(`A document was inserted with the _id: ${result.insertedId}`);
      return aquarium;
    }
    throw new InvalidInputError("Pokemon name or type is invalid");
    //log errors/warning
  } catch (err: unknown) {
    if (err instanceof InvalidInputError) {
      console.log(err.message);
      throw new InvalidInputError("provided the wrong input for addAquariums");
    } else if (err instanceof DatabaseError) {
      console.log(err.message);
      throw new DatabaseError("Database error when using addAquarium");
    } else {
      throw err;
    }
  }
}

/**
 * gets aquarium to established Mongo database connection
 * @param name the name of the aquarium to be fetched
 * @returns the pokemon that was sent in if the operations were successful
 * @throws DatabaseError when db does not exist
 * @throws InvalidInputError when provided tank name is invalid
 */
async function ReadAquarium(name: string): Promise<Aquarium> {
  if (!aquariumsCollection) throw new DatabaseError("Database does not exist");
  try {
    if (_default.isAlpha(name)) {
      let result = await aquariumsCollection.findOne({ tankName: name });
      if (result) {
      }
      if (!result) {
        // handles the null case
        throw new DatabaseError("Find result was null");
      }

      console.log(`A document was found with the _id: ${result._id}`);

      // Destructure match to remove id before returning
      const { _id, ...AquariumWithoutId } = result;
      return AquariumWithoutId; // Typescript will infer this to be of type Pokemon
    } else {
      throw new InvalidInputError();
    }
  } catch (err: unknown) {
    if (err instanceof InvalidInputError) {
      console.log(err.message);
      throw new InvalidInputError("aquarium name provided was invalid");
    } else if (err instanceof DatabaseError) {
      console.log(err.message);
      throw new DatabaseError("Database error when using ReadAquarium");
      throw err;
    } else {
      throw err;
    }
  }
}

/**
 * fetches all aquariums in the mongo db
 * @returns array of all aquariums
 * @throws DatabaseError when db does not exist
 */
async function ReadAllAquariums(): Promise<Aquarium[]> {
  if (!aquariumsCollection) throw new DatabaseError("Database does not exist");
  try {
    const cursor = await aquariumsCollection.find<Aquarium>({});
    let aquarium_list: Aquarium[] = await cursor.toArray();
    if (aquarium_list) {
      console.log("found aquariums");
      return aquarium_list;
    }
    throw new DatabaseError("Aquariums Not Found!");
  } catch (err: unknown) {
    if (err instanceof DatabaseError) {
      console.log(err.message);
      throw new DatabaseError("Database error when using ReadAllAquariums");
    } else {
      throw err;
    }
  }
}

/**
 * updates existing db entry with new document
 * @param oldAquarium Aquarium to be replaced
 * @param newAquarium Aquarium to replace outdated entry
 * @throws DatabaseError when db does not exist
 * @throws InvalidInputError when provided aquariums are invalid
 */
async function updateAquarium(
  oldAquarium: Aquarium,
  newAquarium: Aquarium,
): Promise<Aquarium> {
  if (!aquariumsCollection) throw new DatabaseError("Database does not exist");
  try {
    let result = null;
    let aquarium: Aquarium;

    if (await ReadAquarium(oldAquarium.tankName)) {
      if (
        isValid(
          newAquarium.tankName,
          newAquarium.fish,
          newAquarium.decoration,
          newAquarium.tankSize,
        )
      ) {
        aquariumsCollection.replaceOne(
          { tankName: oldAquarium.tankName },
          newAquarium,
        );
      }
    }
    return newAquarium;
  } catch (err: unknown) {
    if (err instanceof InvalidInputError) {
      console.log(err.message);
      throw new InvalidInputError(
        "provided input for the updateAquarium method is invalid",
      );
    } else if (err instanceof DatabaseError) {
      console.log(err.message);
      throw new DatabaseError("Database error when using ReadAquarium");
    } else {
      throw err;
    }
  }
}

/**
 * deletes specified aquarium from database
 * @param deletableAquarium aquarium to be deleted
 * @returns the deleted aquarium
 * @throws InvalidInputError when provided tank not in database
 */
async function deleteAquarium(deletableAquarium: Aquarium) {
  if (!aquariumsCollection) throw new DatabaseError("Database does not exist");
  try {
    if (await ReadAquarium(deletableAquarium.tankName)) {
      let result = await aquariumsCollection.deleteOne({
        tankName: deletableAquarium.tankName,
      });
      if (result) {
        console.log(`${result.deletedCount} item has been deleted`);
        return deletableAquarium;
      }
    } else {
      throw new InvalidInputError("provided tank not in database");
    }
  } catch (err: unknown) {
    if (err instanceof InvalidInputError) {
      console.log(err.message);
      throw new InvalidInputError("invalid input aquarium for deleteAquarium");
    } else if (err instanceof DatabaseError) {
      console.log(err.message);
      throw new DatabaseError("Database error when using deleteAquarium");
    } else {
      throw err;
    }
  }
}

async function close() {
  try {
    await client.close();
    console.log("MongoDb connection closed");
  } catch (err: unknown) {
    if (err instanceof Error) console.log(err.message);
    else console.log("Unknown error during beforeEach in unit tests");
  }
}

/** Function used only for unit testing purposes */
function getCollection(): Collection<Aquarium> {
  if (!aquariumsCollection) {
    throw new DatabaseError(
      "Collection is not defined.  Db should have been initialized properly before use.",
    );
  }
  return aquariumsCollection;
}

export type { Aquarium };
export {
  initialize,
  addAquarium,
  ReadAquarium,
  ReadAllAquariums,
  updateAquarium,
  deleteAquarium,
  aquariumsCollection,
  close,
  getCollection,
};
