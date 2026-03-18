import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ExperimentPopulationRangeFilterStructure {
    minId: string | null;
    maxId: string | null;

    constructor() {
        this.minId = null;
        this.maxId = null;

    }

    static serialize(value: ExperimentPopulationRangeFilterStructure | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExperimentPopulationRangeFilterStructure | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.minId);
        writer.writeString(value.maxId);

    }

    static serializeArray(value: (ExperimentPopulationRangeFilterStructure | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExperimentPopulationRangeFilterStructure | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExperimentPopulationRangeFilterStructure.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExperimentPopulationRangeFilterStructure | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExperimentPopulationRangeFilterStructure | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExperimentPopulationRangeFilterStructure();
        if (count == 2) {
            value.minId = reader.readString();
            value.maxId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.minId = reader.readString(); if (count == 1) return value;
            value.maxId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExperimentPopulationRangeFilterStructure | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExperimentPopulationRangeFilterStructure | null)[] | null {
        return reader.readArray(reader => ExperimentPopulationRangeFilterStructure.deserializeCore(reader));
    }
}
