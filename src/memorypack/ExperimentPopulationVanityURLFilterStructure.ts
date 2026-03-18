import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ExperimentPopulationVanityURLFilterStructure {
    clanHasVanityUrl: boolean;

    constructor() {
        this.clanHasVanityUrl = false;

    }

    static serialize(value: ExperimentPopulationVanityURLFilterStructure | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExperimentPopulationVanityURLFilterStructure | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeBoolean(value.clanHasVanityUrl);

    }

    static serializeArray(value: (ExperimentPopulationVanityURLFilterStructure | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExperimentPopulationVanityURLFilterStructure | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExperimentPopulationVanityURLFilterStructure.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExperimentPopulationVanityURLFilterStructure | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExperimentPopulationVanityURLFilterStructure | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExperimentPopulationVanityURLFilterStructure();
        if (count == 1) {
            value.clanHasVanityUrl = reader.readBoolean();

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanHasVanityUrl = reader.readBoolean(); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExperimentPopulationVanityURLFilterStructure | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExperimentPopulationVanityURLFilterStructure | null)[] | null {
        return reader.readArray(reader => ExperimentPopulationVanityURLFilterStructure.deserializeCore(reader));
    }
}
