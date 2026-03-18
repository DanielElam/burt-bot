import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class CollectionMetadataUpdated implements IGatewayEvent {
    collectionId: string | null;
    name: string | null;
    description: string | null;
    visibility: number | null;

    constructor() {
        this.collectionId = null;
        this.name = null;
        this.description = null;
        this.visibility = null;

    }

    static serialize(value: CollectionMetadataUpdated | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionMetadataUpdated | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.collectionId);
        writer.writeString(value.name);
        writer.writeString(value.description);
        writer.writeNullableInt32(value.visibility);

    }

    static serializeArray(value: (CollectionMetadataUpdated | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionMetadataUpdated | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionMetadataUpdated.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionMetadataUpdated | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionMetadataUpdated | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionMetadataUpdated();
        if (count == 4) {
            value.collectionId = reader.readString();
            value.name = reader.readString();
            value.description = reader.readString();
            value.visibility = reader.readNullableInt32();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collectionId = reader.readString(); if (count == 1) return value;
            value.name = reader.readString(); if (count == 2) return value;
            value.description = reader.readString(); if (count == 3) return value;
            value.visibility = reader.readNullableInt32(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionMetadataUpdated | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionMetadataUpdated | null)[] | null {
        return reader.readArray(reader => CollectionMetadataUpdated.deserializeCore(reader));
    }
}
