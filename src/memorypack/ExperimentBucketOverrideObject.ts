import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ExperimentBucketOverrideObject {
    b: number;
    k: (string | null)[] | null;

    constructor() {
        this.b = 0;
        this.k = null;

    }

    static serialize(value: ExperimentBucketOverrideObject | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExperimentBucketOverrideObject | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeInt32(value.b);
        writer.writeArray(value.k, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (ExperimentBucketOverrideObject | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExperimentBucketOverrideObject | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExperimentBucketOverrideObject.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExperimentBucketOverrideObject | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExperimentBucketOverrideObject | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExperimentBucketOverrideObject();
        if (count == 2) {
            value.b = reader.readInt32();
            value.k = reader.readArray(reader => reader.readString());

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.b = reader.readInt32(); if (count == 1) return value;
            value.k = reader.readArray(reader => reader.readString()); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExperimentBucketOverrideObject | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExperimentBucketOverrideObject | null)[] | null {
        return reader.readArray(reader => ExperimentBucketOverrideObject.deserializeCore(reader));
    }
}
