import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class SetFavouriteGif implements IGatewayEvent {
    gifId: string | null;
    isFavourite: boolean;

    constructor() {
        this.gifId = null;
        this.isFavourite = false;

    }

    static serialize(value: SetFavouriteGif | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: SetFavouriteGif | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.gifId);
        writer.writeBoolean(value.isFavourite);

    }

    static serializeArray(value: (SetFavouriteGif | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (SetFavouriteGif | null)[] | null): void {
        writer.writeArray(value, (writer, x) => SetFavouriteGif.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): SetFavouriteGif | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): SetFavouriteGif | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new SetFavouriteGif();
        if (count == 2) {
            value.gifId = reader.readString();
            value.isFavourite = reader.readBoolean();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.gifId = reader.readString(); if (count == 1) return value;
            value.isFavourite = reader.readBoolean(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (SetFavouriteGif | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (SetFavouriteGif | null)[] | null {
        return reader.readArray(reader => SetFavouriteGif.deserializeCore(reader));
    }
}
