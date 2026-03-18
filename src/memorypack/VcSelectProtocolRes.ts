import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { VcTransportDetails } from "./VcTransportDetails.js";

export class VcSelectProtocolRes implements IGatewayEvent {
    transports: (VcTransportDetails | null)[] | null;

    constructor() {
        this.transports = null;

    }

    static serialize(value: VcSelectProtocolRes | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcSelectProtocolRes | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeArray(value.transports, (writer, x) => VcTransportDetails.serializeCore(writer, x));

    }

    static serializeArray(value: (VcSelectProtocolRes | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcSelectProtocolRes | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcSelectProtocolRes.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcSelectProtocolRes | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcSelectProtocolRes | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcSelectProtocolRes();
        if (count == 1) {
            value.transports = reader.readArray(reader => VcTransportDetails.deserializeCore(reader));

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.transports = reader.readArray(reader => VcTransportDetails.deserializeCore(reader)); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcSelectProtocolRes | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcSelectProtocolRes | null)[] | null {
        return reader.readArray(reader => VcSelectProtocolRes.deserializeCore(reader));
    }
}
