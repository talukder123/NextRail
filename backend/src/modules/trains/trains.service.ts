
import { ObjectId } from "mongodb";

import { trainCollection, type Train } from "./trains.model.js";

// Create a new train
const createTrain = async (
  trainData: Omit<
    Train,
    "_id" | "confirmedCount" | "createdAt" | "updatedAt"
  >
): Promise<Train> => {
  const now = new Date();

  const newTrain: Train = {
    _id: new ObjectId(),
    ...trainData,
    confirmedCount: 0,
    createdAt: now,
    updatedAt: now,
  };

  await trainCollection.insertOne(newTrain);

  return newTrain;
};

// Load all trains
const loadAllTrains = async (): Promise<Train[]> => {
  const cursor = trainCollection.find();

  return cursor.toArray();
};

// Load a train by ID
const loadTrainById = async (id: string): Promise<Train | null> => {
  if (!ObjectId.isValid(id)) return null;

  return trainCollection.findOne({
    _id: new ObjectId(id),
  });
};

// Update a train
const updateTrain = async (
  id: string,
  updateData: Partial<
    Omit<Train, "_id" | "confirmedCount" | "createdAt" | "updatedAt">
  >
): Promise<Train | null> => {
  if (!ObjectId.isValid(id)) return null;

  const result = await trainCollection.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        ...updateData,
        updatedAt: new Date(),
      },
    }
  );

  if (result.matchedCount === 0) return null;

  return loadTrainById(id);
};

// Delete a train
const deleteTrain = async (id: string): Promise<boolean> => {
  if (!ObjectId.isValid(id)) return false;

  const result = await trainCollection.deleteOne({
    _id: new ObjectId(id),
  });

  return result.deletedCount > 0;
};

// Search trains
const searchTrains = async (
  origin?: string,
  destination?: string
): Promise<Train[]> => {
  const query: Record<string, unknown> = {};

  if (origin) {
    query.origin = { $regex: origin, $options: "i" };
  }

  if (destination) {
    query.destination = { $regex: destination, $options: "i" };
  }

  const cursor = trainCollection.find(query);

  return cursor.toArray();
};

// Export train services
export default {
  createTrain,
  loadAllTrains,
  loadTrainById,
  updateTrain,
  deleteTrain,
  searchTrains,
};
