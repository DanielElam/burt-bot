import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class CollectionItemRemoved implements IGatewayEvent {
    collectionId: string | null;
    itemId: string | null;

    constructor() {
        this.collectionId = null;
        this.itemId = null;

    }

    static serialize(value: CollectionItemRemoved | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionItemRemoved | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.collectionId);
        writer.writeString(value.itemId);

    }

    static serializeArray(value: (CollectionItemRemoved | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionItemRemoved | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionItemRemoved.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionItemRemoved | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionItemRemoved | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionItemRemoved();
        if (count == 2) {
            value.collectionId = reader.readString();
            value.itemId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collectionId = reader.readString(); if (count == 1) return value;
            value.itemId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionItemRemoved | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionItemRemoved | null)[] | null {
        return reader.readArray(reader => CollectionItemRemoved.deserializeCore(reader));
    }
}
