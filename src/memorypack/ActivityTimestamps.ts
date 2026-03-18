import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ActivityTimestamps {
    start: Date | null;
    end: Date | null;

    constructor() {
        this.start = null;
        this.end = null;

    }

    static serialize(value: ActivityTimestamps | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ActivityTimestamps | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeNullableDate(value.start);
        writer.writeNullableDate(value.end);

    }

    static serializeArray(value: (ActivityTimestamps | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ActivityTimestamps | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ActivityTimestamps.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ActivityTimestamps | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ActivityTimestamps | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ActivityTimestamps();
        if (count == 2) {
            value.start = reader.readNullableDate();
            value.end = reader.readNullableDate();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.start = reader.readNullableDate(); if (count == 1) return value;
            value.end = reader.readNullableDate(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ActivityTimestamps | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ActivityTimestamps | null)[] | null {
        return reader.readArray(reader => ActivityTimestamps.deserializeCore(reader));
    }
}
