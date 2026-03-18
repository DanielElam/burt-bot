import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { RelationshipView } from "./RelationshipView.js";

export class RelationshipUpdate implements IGatewayEvent {
    userId: string | null;
    shouldNotify: boolean;
    relationship: RelationshipView | null;

    constructor() {
        this.userId = null;
        this.shouldNotify = false;
        this.relationship = null;

    }

    static serialize(value: RelationshipUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: RelationshipUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.userId);
        writer.writeBoolean(value.shouldNotify);
        RelationshipView.serializeCore(writer, value.relationship);

    }

    static serializeArray(value: (RelationshipUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (RelationshipUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => RelationshipUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): RelationshipUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): RelationshipUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new RelationshipUpdate();
        if (count == 3) {
            value.userId = reader.readString();
            value.shouldNotify = reader.readBoolean();
            value.relationship = RelationshipView.deserializeCore(reader);

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.userId = reader.readString(); if (count == 1) return value;
            value.shouldNotify = reader.readBoolean(); if (count == 2) return value;
            value.relationship = RelationshipView.deserializeCore(reader); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (RelationshipUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (RelationshipUpdate | null)[] | null {
        return reader.readArray(reader => RelationshipUpdate.deserializeCore(reader));
    }
}
