import { Connection } from "mongoose";

interface Imongoose {
    connection: Connection | null,
    promise: Promise | null

}

declare global {
    var mongoose: Imongoose = {
        connection: Connection || null,
        promise: Promise<Connection> || null
    }
}

export {}