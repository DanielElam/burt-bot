import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ExperimentPopulationRangeObject } from "./ExperimentPopulationRangeObject.js";
import { ExperimentPopulationFiltersObject } from "./ExperimentPopulationFiltersObject.js";

export class ExperimentPopulationObject {
    ranges: (ExperimentPopulationRangeObject | null)[] | null;
    filters: ExperimentPopulationFiltersObject | null;

    constructor() {
        this.ranges = null;
        this.filters = null;

    }

    static serialize(value: ExperimentPopulationObject | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExperimentPopulationObject | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeArray(value.ranges, (writer, x) => ExperimentPopulationRangeObject.serializeCore(writer, x));
        ExperimentPopulationFiltersObject.serializeCore(writer, value.filters);

    }

    static serializeArray(value: (ExperimentPopulationObject | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExperimentPopulationObject | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExperimentPopulationObject.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExperimentPopulationObject | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExperimentPopulationObject | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExperimentPopulationObject();
        if (count == 2) {
            value.ranges = reader.readArray(reader => ExperimentPopulationRangeObject.deserializeCore(reader));
            value.filters = ExperimentPopulationFiltersObject.deserializeCore(reader);

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.ranges = reader.readArray(reader => ExperimentPopulationRangeObject.deserializeCore(reader)); if (count == 1) return value;
            value.filters = ExperimentPopulationFiltersObject.deserializeCore(reader); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExperimentPopulationObject | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExperimentPopulationObject | null)[] | null {
        return reader.readArray(reader => ExperimentPopulationObject.deserializeCore(reader));
    }
}
