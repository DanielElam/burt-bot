import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ExperimentPopulationRangeByHashFilterStructure {
    hashKey: number;
    target: number;

    constructor() {
        this.hashKey = 0;
        this.target = 0;

    }

    static serialize(value: ExperimentPopulationRangeByHashFilterStructure | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExperimentPopulationRangeByHashFilterStructure | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeUint32(value.hashKey);
        writer.writeInt32(value.target);

    }

    static serializeArray(value: (ExperimentPopulationRangeByHashFilterStructure | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExperimentPopulationRangeByHashFilterStructure | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExperimentPopulationRangeByHashFilterStructure.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExperimentPopulationRangeByHashFilterStructure | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExperimentPopulationRangeByHashFilterStructure | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExperimentPopulationRangeByHashFilterStructure();
        if (count == 2) {
            value.hashKey = reader.readUint32();
            value.target = reader.readInt32();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.hashKey = reader.readUint32(); if (count == 1) return value;
            value.target = reader.readInt32(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExperimentPopulationRangeByHashFilterStructure | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExperimentPopulationRangeByHashFilterStructure | null)[] | null {
        return reader.readArray(reader => ExperimentPopulationRangeByHashFilterStructure.deserializeCore(reader));
    }
}
