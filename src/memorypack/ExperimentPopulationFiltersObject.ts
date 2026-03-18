import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ExperimentPopulationClanFeatureFilterStructure } from "./ExperimentPopulationClanFeatureFilterStructure.js";
import { ExperimentPopulationRangeFilterStructure } from "./ExperimentPopulationRangeFilterStructure.js";
import { ExperimentPopulationIDFilterStructure } from "./ExperimentPopulationIDFilterStructure.js";
import { ExperimentPopulationHubTypeFilterStructure } from "./ExperimentPopulationHubTypeFilterStructure.js";
import { ExperimentPopulationVanityURLFilterStructure } from "./ExperimentPopulationVanityURLFilterStructure.js";
import { ExperimentPopulationRangeByHashFilterStructure } from "./ExperimentPopulationRangeByHashFilterStructure.js";

export class ExperimentPopulationFiltersObject {
    clanHasFeature: ExperimentPopulationClanFeatureFilterStructure | null;
    clanIdRange: ExperimentPopulationRangeFilterStructure | null;
    clanAgeRangeDays: ExperimentPopulationRangeFilterStructure | null;
    clanMemberCountRange: ExperimentPopulationRangeFilterStructure | null;
    clanIds: ExperimentPopulationIDFilterStructure | null;
    clanHubTypes: ExperimentPopulationHubTypeFilterStructure | null;
    clanHasVanityUrl: ExperimentPopulationVanityURLFilterStructure | null;
    clanInRangeByHash: ExperimentPopulationRangeByHashFilterStructure | null;

    constructor() {
        this.clanHasFeature = null;
        this.clanIdRange = null;
        this.clanAgeRangeDays = null;
        this.clanMemberCountRange = null;
        this.clanIds = null;
        this.clanHubTypes = null;
        this.clanHasVanityUrl = null;
        this.clanInRangeByHash = null;

    }

    static serialize(value: ExperimentPopulationFiltersObject | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExperimentPopulationFiltersObject | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(8);
        ExperimentPopulationClanFeatureFilterStructure.serializeCore(writer, value.clanHasFeature);
        ExperimentPopulationRangeFilterStructure.serializeCore(writer, value.clanIdRange);
        ExperimentPopulationRangeFilterStructure.serializeCore(writer, value.clanAgeRangeDays);
        ExperimentPopulationRangeFilterStructure.serializeCore(writer, value.clanMemberCountRange);
        ExperimentPopulationIDFilterStructure.serializeCore(writer, value.clanIds);
        ExperimentPopulationHubTypeFilterStructure.serializeCore(writer, value.clanHubTypes);
        ExperimentPopulationVanityURLFilterStructure.serializeCore(writer, value.clanHasVanityUrl);
        ExperimentPopulationRangeByHashFilterStructure.serializeCore(writer, value.clanInRangeByHash);

    }

    static serializeArray(value: (ExperimentPopulationFiltersObject | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExperimentPopulationFiltersObject | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExperimentPopulationFiltersObject.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExperimentPopulationFiltersObject | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExperimentPopulationFiltersObject | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExperimentPopulationFiltersObject();
        if (count == 8) {
            value.clanHasFeature = ExperimentPopulationClanFeatureFilterStructure.deserializeCore(reader);
            value.clanIdRange = ExperimentPopulationRangeFilterStructure.deserializeCore(reader);
            value.clanAgeRangeDays = ExperimentPopulationRangeFilterStructure.deserializeCore(reader);
            value.clanMemberCountRange = ExperimentPopulationRangeFilterStructure.deserializeCore(reader);
            value.clanIds = ExperimentPopulationIDFilterStructure.deserializeCore(reader);
            value.clanHubTypes = ExperimentPopulationHubTypeFilterStructure.deserializeCore(reader);
            value.clanHasVanityUrl = ExperimentPopulationVanityURLFilterStructure.deserializeCore(reader);
            value.clanInRangeByHash = ExperimentPopulationRangeByHashFilterStructure.deserializeCore(reader);

        }
        else if (count > 8) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanHasFeature = ExperimentPopulationClanFeatureFilterStructure.deserializeCore(reader); if (count == 1) return value;
            value.clanIdRange = ExperimentPopulationRangeFilterStructure.deserializeCore(reader); if (count == 2) return value;
            value.clanAgeRangeDays = ExperimentPopulationRangeFilterStructure.deserializeCore(reader); if (count == 3) return value;
            value.clanMemberCountRange = ExperimentPopulationRangeFilterStructure.deserializeCore(reader); if (count == 4) return value;
            value.clanIds = ExperimentPopulationIDFilterStructure.deserializeCore(reader); if (count == 5) return value;
            value.clanHubTypes = ExperimentPopulationHubTypeFilterStructure.deserializeCore(reader); if (count == 6) return value;
            value.clanHasVanityUrl = ExperimentPopulationVanityURLFilterStructure.deserializeCore(reader); if (count == 7) return value;
            value.clanInRangeByHash = ExperimentPopulationRangeByHashFilterStructure.deserializeCore(reader); if (count == 8) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExperimentPopulationFiltersObject | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExperimentPopulationFiltersObject | null)[] | null {
        return reader.readArray(reader => ExperimentPopulationFiltersObject.deserializeCore(reader));
    }
}
