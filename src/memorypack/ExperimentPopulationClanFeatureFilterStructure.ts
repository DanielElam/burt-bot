import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ExperimentPopulationClanFeatureFilterStructure {
    clanFeatures: (string | null)[] | null;

    constructor() {
        this.clanFeatures = null;

    }

    static serialize(value: ExperimentPopulationClanFeatureFilterStructure | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExperimentPopulationClanFeatureFilterStructure | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeArray(value.clanFeatures, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (ExperimentPopulationClanFeatureFilterStructure | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExperimentPopulationClanFeatureFilterStructure | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExperimentPopulationClanFeatureFilterStructure.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExperimentPopulationClanFeatureFilterStructure | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExperimentPopulationClanFeatureFilterStructure | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExperimentPopulationClanFeatureFilterStructure();
        if (count == 1) {
            value.clanFeatures = reader.readArray(reader => reader.readString());

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanFeatures = reader.readArray(reader => reader.readString()); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExperimentPopulationClanFeatureFilterStructure | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExperimentPopulationClanFeatureFilterStructure | null)[] | null {
        return reader.readArray(reader => ExperimentPopulationClanFeatureFilterStructure.deserializeCore(reader));
    }
}
