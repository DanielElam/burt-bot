import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ExperimentPopulationRolloutStructure {
    s: number;
    e: number;

    constructor() {
        this.s = 0;
        this.e = 0;

    }

    static serialize(value: ExperimentPopulationRolloutStructure | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExperimentPopulationRolloutStructure | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeInt32(value.s);
        writer.writeInt32(value.e);

    }

    static serializeArray(value: (ExperimentPopulationRolloutStructure | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExperimentPopulationRolloutStructure | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExperimentPopulationRolloutStructure.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExperimentPopulationRolloutStructure | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExperimentPopulationRolloutStructure | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExperimentPopulationRolloutStructure();
        if (count == 2) {
            value.s = reader.readInt32();
            value.e = reader.readInt32();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.s = reader.readInt32(); if (count == 1) return value;
            value.e = reader.readInt32(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExperimentPopulationRolloutStructure | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExperimentPopulationRolloutStructure | null)[] | null {
        return reader.readArray(reader => ExperimentPopulationRolloutStructure.deserializeCore(reader));
    }
}
