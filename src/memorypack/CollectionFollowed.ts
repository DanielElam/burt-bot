import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class CollectionFollowed implements IGatewayEvent {
    collectionId: string | null;
    userId: string | null;
    followerCount: number;

    constructor() {
        this.collectionId = null;
        this.userId = null;
        this.followerCount = 0;

    }

    static serialize(value: CollectionFollowed | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionFollowed | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.collectionId);
        writer.writeString(value.userId);
        writer.writeInt32(value.followerCount);

    }

    static serializeArray(value: (CollectionFollowed | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionFollowed | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionFollowed.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionFollowed | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionFollowed | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionFollowed();
        if (count == 3) {
            value.collectionId = reader.readString();
            value.userId = reader.readString();
            value.followerCount = reader.readInt32();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collectionId = reader.readString(); if (count == 1) return value;
            value.userId = reader.readString(); if (count == 2) return value;
            value.followerCount = reader.readInt32(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionFollowed | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionFollowed | null)[] | null {
        return reader.readArray(reader => CollectionFollowed.deserializeCore(reader));
    }
}
