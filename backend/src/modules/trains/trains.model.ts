
import { ObjectId } from "mongodb";
import { db } from "../../config/database.js";

export interface Train {
  _id?: ObjectId;
  name: string;
  number: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  timezone: "Asia/Dhaka";
  fare: {
    amountMinor: number;
    currency: "BDT";
  };
  capacity: number;
  confirmedCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export const trainCollection = db.collection<Train>("trains");