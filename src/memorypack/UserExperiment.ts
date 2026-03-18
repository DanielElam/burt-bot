import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class UserExperiment {
    hash: number;
    revision: number;
    bucket: number;
    override: number;
    population: number;
    hashResult: number;
    aaMode: number;
    triggerDebugging: number;
    holdoutName: string | null;
    holdoutRevision: number | null;
    holdoutBucket: number | null;

    constructor() {
        this.hash = 0;
        this.revision = 0;
        this.bucket = 0;
        this.override = 0;
        this.population = 0;
        this.hashResult = 0;
        this.aaMode = 0;
        this.triggerDebugging = 0;
        this.holdoutName = null;
        this.holdoutRevision = null;
        this.holdoutBucket = null;

    }

    static serialize(value: UserExperiment | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UserExperiment | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(11);
        writer.writeUint32(value.hash);
        writer.writeInt32(value.revision);
        writer.writeInt32(value.bucket);
        writer.writeInt32(value.override);
        writer.writeInt32(value.population);
        writer.writeInt32(value.hashResult);
        writer.writeInt32(value.aaMode);
        writer.writeInt32(value.triggerDebugging);
        writer.writeString(value.holdoutName);
        writer.writeNullableInt32(value.holdoutRevision);
        writer.writeNullableInt32(value.holdoutBucket);

    }

    static serializeArray(value: (UserExperiment | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UserExperiment | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UserExperiment.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UserExperiment | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UserExperiment | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UserExperiment();
        if (count == 11) {
            value.hash = reader.readUint32();
            value.revision = reader.readInt32();
            value.bucket = reader.readInt32();
            value.override = reader.readInt32();
            value.population = reader.readInt32();
            value.hashResult = reader.readInt32();
            value.aaMode = reader.readInt32();
            value.triggerDebugging = reader.readInt32();
            value.holdoutName = reader.readString();
            value.holdoutRevision = reader.readNullableInt32();
            value.holdoutBucket = reader.readNullableInt32();

        }
        else if (count > 11) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.hash = reader.readUint32(); if (count == 1) return value;
            value.revision = reader.readInt32(); if (count == 2) return value;
            value.bucket = reader.readInt32(); if (count == 3) return value;
            value.override = reader.readInt32(); if (count == 4) return value;
            value.population = reader.readInt32(); if (count == 5) return value;
            value.hashResult = reader.readInt32(); if (count == 6) return value;
            value.aaMode = reader.readInt32(); if (count == 7) return value;
            value.triggerDebugging = reader.readInt32(); if (count == 8) return value;
            value.holdoutName = reader.readString(); if (count == 9) return value;
            value.holdoutRevision = reader.readNullableInt32(); if (count == 10) return value;
            value.holdoutBucket = reader.readNullableInt32(); if (count == 11) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UserExperiment | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UserExperiment | null)[] | null {
        return reader.readArray(reader => UserExperiment.deserializeCore(reader));
    }
}
