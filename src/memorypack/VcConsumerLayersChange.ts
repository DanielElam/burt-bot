import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VcConsumerLayersChange {
    consumerId: string | null;
    spatialLayer: number | null;
    temporalLayer: number | null;

    constructor() {
        this.consumerId = null;
        this.spatialLayer = null;
        this.temporalLayer = null;

    }

    static serialize(value: VcConsumerLayersChange | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcConsumerLayersChange | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.consumerId);
        writer.writeNullableUint8(value.spatialLayer);
        writer.writeNullableUint8(value.temporalLayer);

    }

    static serializeArray(value: (VcConsumerLayersChange | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcConsumerLayersChange | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcConsumerLayersChange.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcConsumerLayersChange | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcConsumerLayersChange | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcConsumerLayersChange();
        if (count == 3) {
            value.consumerId = reader.readString();
            value.spatialLayer = reader.readNullableUint8();
            value.temporalLayer = reader.readNullableUint8();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.consumerId = reader.readString(); if (count == 1) return value;
            value.spatialLayer = reader.readNullableUint8(); if (count == 2) return value;
            value.temporalLayer = reader.readNullableUint8(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcConsumerLayersChange | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcConsumerLayersChange | null)[] | null {
        return reader.readArray(reader => VcConsumerLayersChange.deserializeCore(reader));
    }
}
