import { ObjectId } from "mongodb";
import db from "../config/database.js";

const clubes = db.collection("clubes");

export async function getClubes() {
    return clubes.find().toArray();
}

export async function getClubById(id) {
    return clubes.findOne({ _id: new ObjectId(id) });
}

export async function createClub(club) {
    const result = await clubes.insertOne(club);
    return { ...club, _id: result.insertedId };
}

export async function updateClub(id, datos) {
    return clubes.findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: datos },
        { returnDocument: "after" }
    );
}

export async function deleteClub(id) {
    const result = await clubes.deleteOne({
        _id: new ObjectId(id)
    });

    return result.deletedCount > 0;
}
