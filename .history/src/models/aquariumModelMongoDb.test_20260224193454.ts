import * as model from "./aquariumModelMongoDb.js";

function getCollection() : Collection<model.Aquarium> {
  if (!pokemonsCollection) {
    throw new DatabaseError("Collection is not defined.  Db should have been initialized properly before use.");
  }
  return pokemonsCollection;
}


