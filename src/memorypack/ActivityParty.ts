import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ActivityParty {
    partyId: string | null;
    currentSize: number | null;
    maxSize: number | null;

    constructor() {
        this.partyId = null;
        this.currentSize = null;
        this.maxSize = null;

    }

    static serialize(value: ActivityParty | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ActivityParty | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.partyId);
        writer.writeNullableInt32(value.currentSize);
        writer.writeNullableInt32(value.maxSize);

    }

    static serializeArray(value: (ActivityParty | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ActivityParty | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ActivityParty.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ActivityParty | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ActivityParty | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ActivityParty();
        if (count == 3) {
            value.partyId = reader.readString();
            value.currentSize = reader.readNullableInt32();
            value.maxSize = reader.readNullableInt32();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.partyId = reader.readString(); if (count == 1) return value;
            value.currentSize = reader.readNullableInt32(); if (count == 2) return value;
            value.maxSize = reader.readNullableInt32(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ActivityParty | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ActivityParty | null)[] | null {
        return reader.readArray(reader => ActivityParty.deserializeCore(reader));
    }
}
