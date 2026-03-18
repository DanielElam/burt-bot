import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ExperimentPopulationObject } from "./ExperimentPopulationObject.js";
import { ExperimentBucketOverrideObject } from "./ExperimentBucketOverrideObject.js";

export class ClanExperiment {
    hash: number;
    hashKey: string | null;
    revision: number;
    populations: (ExperimentPopulationObject | null)[] | null;
    overrides: (ExperimentBucketOverrideObject | null)[] | null;
    overridesFormatted: ((ExperimentPopulationObject | null)[] | null)[] | null;
    holdoutName: string | null;
    holdoutBucket: number | null;
    aaMode: number;
    triggerDebugging: number;

    constructor() {
        this.hash = 0;
        this.hashKey = null;
        this.revision = 0;
        this.populations = null;
        this.overrides = null;
        this.overridesFormatted = null;
        this.holdoutName = null;
        this.holdoutBucket = null;
        this.aaMode = 0;
        this.triggerDebugging = 0;

    }

    static serialize(value: ClanExperiment | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanExperiment | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(10);
        writer.writeUint32(value.hash);
        writer.writeString(value.hashKey);
        writer.writeInt32(value.revision);
        writer.writeArray(value.populations, (writer, x) => ExperimentPopulationObject.serializeCore(writer, x));
        writer.writeArray(value.overrides, (writer, x) => ExperimentBucketOverrideObject.serializeCore(writer, x));
        writer.writeArray(value.overridesFormatted, (writer, x) => writer.writeArray(x, (writer, x) => ExperimentPopulationObject.serializeCore(writer, x)));
        writer.writeString(value.holdoutName);
        writer.writeNullableInt32(value.holdoutBucket);
        writer.writeInt32(value.aaMode);
        writer.writeInt32(value.triggerDebugging);

    }

    static serializeArray(value: (ClanExperiment | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanExperiment | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanExperiment.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanExperiment | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanExperiment | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanExperiment();
        if (count == 10) {
            value.hash = reader.readUint32();
            value.hashKey = reader.readString();
            value.revision = reader.readInt32();
            value.populations = reader.readArray(reader => ExperimentPopulationObject.deserializeCore(reader));
            value.overrides = reader.readArray(reader => ExperimentBucketOverrideObject.deserializeCore(reader));
            value.overridesFormatted = reader.readArray(reader => reader.readArray(reader => ExperimentPopulationObject.deserializeCore(reader)));
            value.holdoutName = reader.readString();
            value.holdoutBucket = reader.readNullableInt32();
            value.aaMode = reader.readInt32();
            value.triggerDebugging = reader.readInt32();

        }
        else if (count > 10) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.hash = reader.readUint32(); if (count == 1) return value;
            value.hashKey = reader.readString(); if (count == 2) return value;
            value.revision = reader.readInt32(); if (count == 3) return value;
            value.populations = reader.readArray(reader => ExperimentPopulationObject.deserializeCore(reader)); if (count == 4) return value;
            value.overrides = reader.readArray(reader => ExperimentBucketOverrideObject.deserializeCore(reader)); if (count == 5) return value;
            value.overridesFormatted = reader.readArray(reader => reader.readArray(reader => ExperimentPopulationObject.deserializeCore(reader))); if (count == 6) return value;
            value.holdoutName = reader.readString(); if (count == 7) return value;
            value.holdoutBucket = reader.readNullableInt32(); if (count == 8) return value;
            value.aaMode = reader.readInt32(); if (count == 9) return value;
            value.triggerDebugging = reader.readInt32(); if (count == 10) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanExperiment | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanExperiment | null)[] | null {
        return reader.readArray(reader => ClanExperiment.deserializeCore(reader));
    }
}
