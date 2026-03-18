import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class CollectionLiked implements IGatewayEvent {
    collectionId: string | null;
    userId: string | null;
    likeCount: number;

    constructor() {
        this.collectionId = null;
        this.userId = null;
        this.likeCount = 0;

    }

    static serialize(value: CollectionLiked | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionLiked | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.collectionId);
        writer.writeString(value.userId);
        writer.writeInt32(value.likeCount);

    }

    static serializeArray(value: (CollectionLiked | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionLiked | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionLiked.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionLiked | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionLiked | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionLiked();
        if (count == 3) {
            value.collectionId = reader.readString();
            value.userId = reader.readString();
            value.likeCount = reader.readInt32();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collectionId = reader.readString(); if (count == 1) return value;
            value.userId = reader.readString(); if (count == 2) return value;
            value.likeCount = reader.readInt32(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionLiked | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionLiked | null)[] | null {
        return reader.readArray(reader => CollectionLiked.deserializeCore(reader));
    }
}
