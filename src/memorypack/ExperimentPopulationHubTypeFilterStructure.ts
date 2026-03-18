import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ExperimentPopulationHubTypeFilterStructure {
    clanHubTypes: number[] | null;

    constructor() {
        this.clanHubTypes = null;

    }

    static serialize(value: ExperimentPopulationHubTypeFilterStructure | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExperimentPopulationHubTypeFilterStructure | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeArray(value.clanHubTypes, (writer, x) => writer.writeInt32(x));

    }

    static serializeArray(value: (ExperimentPopulationHubTypeFilterStructure | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExperimentPopulationHubTypeFilterStructure | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExperimentPopulationHubTypeFilterStructure.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExperimentPopulationHubTypeFilterStructure | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExperimentPopulationHubTypeFilterStructure | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExperimentPopulationHubTypeFilterStructure();
        if (count == 1) {
            value.clanHubTypes = reader.readArray(reader => reader.readInt32());

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanHubTypes = reader.readArray(reader => reader.readInt32()); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExperimentPopulationHubTypeFilterStructure | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExperimentPopulationHubTypeFilterStructure | null)[] | null {
        return reader.readArray(reader => ExperimentPopulationHubTypeFilterStructure.deserializeCore(reader));
    }
}
