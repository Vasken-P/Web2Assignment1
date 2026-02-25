import * as model from "./aquariumModelMongoDb.js";
import { DatabaseError } from "./DatabaseError.js";
import { MongoError, Db, MongoClient, Collection } from "mongodb";

function getCollection() : Collection<model.Aquarium> {
  if (!model.aquariumsCollection) {
    throw new DatabaseError("Collection is not defined.  Db should have been initialized properly before use.");
  }
  if(model.aquariumsCollection != undefined){
    return model.aquariumsCollection;
  }
  
}


