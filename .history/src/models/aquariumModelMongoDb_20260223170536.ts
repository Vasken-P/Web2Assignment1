import { MongoError, Db, MongoClient, Collection } from "mongodb";
import type { Decimal128, Document, Double } from "mongodb";
import { isValid } from "./validateUtils.js";
import { DatabaseError } from "./DatabaseError.js";
import { InvalidInputError } from "./InvalidInputError.js";
import _default from "validator";
import type { promises } from "dns";

let client: MongoClient;
let aquariumsCollection: Collection<Aquarium> | undefined;
const dbName: string = "aquarium_db";

interface Aquarium {
  tank_name: string;
  fishes: {
    name: string;
    species: string;
  }[];
  decoration: {
    name: string;
    color: string;
  };
  water_filter: string;

  tank_size: number;
  tank_quality: number;

  ph_level: number;
  co2_level: number;
  temperature: number;

  light_type: string;
  nitrate_concentration: number;
  water_changes: number;
}

/**
 * Connect up to the online MongoDb database with the name stored in dbName
 */
async function initialize(): Promise<void> {
  try {
    const url = `${process.env.URL_PRE}${process.env.MONGODB_PWD}${process.env.URL_POST}`;
    client = new MongoClient(url); // store connected client for use while the app is running
    await client.connect();
    console.log("Connected to MongoDb");

    const db = client.db(dbName);

    // Check to see if the pokemons collection exists
    let collectionCursor = db.listCollections({ name: "aquariums" });
    let collectionArray = await collectionCursor.toArray();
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
 * adds an aquarium object to mongodb
 * @param tank_name name of the tank
 * @param fishes array of fish in the tank
 * @param decoration decoration object in the tank
 * @param water_filter filter for aquarium
 * @param tank_size size of aquarium in gallons
 * @param tank_quality quality rating of aquarium up to 5
 * @param ph_level ph level of aquarium (1 to 14)
 * @param co2_level co2 level in tank (grade up to 5)
 * @param temperature temperature of water in celsius
 * @param light_type type of bulb of aquarium light
 * @param nitrate_concentration ppm concentration of nitrate in tank (up to 75)
 * @param water_changes amount of times water must be changed a day
 * @returns aquarium object
 */
async function addAquarium(
  tank_name: string,
  fishes: { name: string; species: string }[],
  decoration: { name: string; color: string },
  water_filter: string,
  tank_size: number,
  tank_quality: number,
  ph_level: number,
  co2_level: number,
  temperature: number,
  light_type: string,
  nitrate_concentration: number,
  water_changes: number,
): Promise<Aquarium> {
  if (!aquariumsCollection) throw new DatabaseError("Database does not exist");
  try {
    let result = null;
    let aquarium: Aquarium;

    if (isValid(tank_name, water_filter)) {
      aquarium = {
        tank_name,
        fishes,
        decoration,
        water_filter,
        tank_size,
        tank_quality,
        ph_level,
        co2_level,
        temperature,
        light_type,
        nitrate_concentration,
        water_changes,
      };
      result = await aquariumsCollection.insertOne(aquarium);
      console.log(`A document was inserted with the _id: ${result.insertedId}`);
      return aquarium;
    }
    throw new InvalidInputError("Pokemon name or type is invalid");
    //log errors/warning
  } catch (err: unknown) {
    if (err instanceof InvalidInputError) {
      throw err;
    } else if (err instanceof DatabaseError) {
      throw err;
    } else {
      throw err;
    }
  }
}

/**
 * gets aquarium to established Mongo database connection
 * @param name the name of the aquarium to be fetched
 * @returns the pokemon that was sent in if the operations were successful
 * @throws MongoError when db does not exist
 * @throws InvalidInputError when provided tank name is invalid
 *
 */
async function ReadAquarium(name: string): Promise<Aquarium | null> {
  if (!aquariumsCollection) throw new MongoError("Database does not exist");
  try {
    if (_default.isAlpha(name)) {
      let result = await aquariumsCollection.findOne({ tank_name: name });
      if (result) {
        console.log(`A document was found with the _id: ${result._id}`);
      }
      
      return result;
    }
    throw new InvalidInputError("Pokemon name or type is invalid");
  } catch (err: unknown) {
    if (err instanceof InvalidInputError) {
      throw err;
    } else if (err instanceof MongoError) {
      throw err;
    } else {
      throw err;
    }
  }
}

/**
 * fetches all aquariums in the mongo db
 * @returns array of all aquariums
 * @throws MongoError when db does not exist
 */
async function ReadAllAquariums(): Promise<Aquarium[]> {
  if (!aquariumsCollection) throw new MongoError("Database does not exist");
  try {
    const cursor = await aquariumsCollection.find<Aquarium>({});
    let aquarium_list: Aquarium[] = await cursor.toArray();
    if (aquarium_list) {
      console.log("found aquariums");
      return aquarium_list;
    }
    throw new MongoError("Aquariums Not Found!");
  } catch (err: unknown) {
    if (err instanceof MongoError) {
      throw err;
    } else {
      throw err;
    }
  }
}

/**
 * updates existing db entry with new document
 * @param oldAquarium Aquarium to be replaced
 * @param newAquarium Aquarium to replace outdated entry
 * @throws MongoError when db does not exist
 * @throws InvalidInputError when provided aquariums are invalid
 */
async function updateAquarium(oldAquarium: Aquarium, newAquarium: Aquarium): Promise<Aquarium> {
  if (!aquariumsCollection) throw new DatabaseError("Database does not exist");
  try {
    let result = null;
    let aquarium: Aquarium;

    if (await ReadAquarium(oldAquarium.tank_name)) {
      if (isValid(newAquarium.tank_name, newAquarium.water_filter)) {
        aquariumsCollection.updateOne(
          { tank_name: oldAquarium.tank_name },
          newAquarium,
        );
      }
    }
    return newAquarium
  } catch (err: unknown) {
    if (err instanceof InvalidInputError) {
      throw err;
    } else if (err instanceof DatabaseError) {
      throw err;
    } else {
      throw err;
    }
  }
}
export type { Aquarium as Pokemon };
export { initialize, addAquarium, ReadAquarium, ReadAllAquariums };
