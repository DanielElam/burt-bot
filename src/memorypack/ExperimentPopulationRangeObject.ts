import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ExperimentPopulationRolloutStructure } from "./ExperimentPopulationRolloutStructure.js";

export class ExperimentPopulationRangeObject {
    bucket: number;
    rollout: (ExperimentPopulationRolloutStructure | null)[] | null;

    constructor() {
        this.bucket = 0;
        this.rollout = null;

    }

    static serialize(value: ExperimentPopulationRangeObject | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExperimentPopulationRangeObject | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeInt32(value.bucket);
        writer.writeArray(value.rollout, (writer, x) => ExperimentPopulationRolloutStructure.serializeCore(writer, x));

    }

    static serializeArray(value: (ExperimentPopulationRangeObject | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExperimentPopulationRangeObject | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExperimentPopulationRangeObject.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExperimentPopulationRangeObject | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExperimentPopulationRangeObject | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExperimentPopulationRangeObject();
        if (count == 2) {
            value.bucket = reader.readInt32();
            value.rollout = reader.readArray(reader => ExperimentPopulationRolloutStructure.deserializeCore(reader));

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.bucket = reader.readInt32(); if (count == 1) return value;
            value.rollout = reader.readArray(reader => ExperimentPopulationRolloutStructure.deserializeCore(reader)); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExperimentPopulationRangeObject | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExperimentPopulationRangeObject | null)[] | null {
        return reader.readArray(reader => ExperimentPopulationRangeObject.deserializeCore(reader));
    }
}
