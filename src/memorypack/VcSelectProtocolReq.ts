import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { VoiceServerProtocol } from "./VoiceServerProtocol.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VcSelectProtocolReq implements IGatewayEvent {
    protocol: VoiceServerProtocol;
    sctpCapabilities: string | null;

    constructor() {
        this.protocol = 0;
        this.sctpCapabilities = null;

    }

    static serialize(value: VcSelectProtocolReq | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcSelectProtocolReq | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeInt32(value.protocol);
        writer.writeString(value.sctpCapabilities);

    }

    static serializeArray(value: (VcSelectProtocolReq | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcSelectProtocolReq | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcSelectProtocolReq.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcSelectProtocolReq | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcSelectProtocolReq | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcSelectProtocolReq();
        if (count == 2) {
            value.protocol = reader.readInt32();
            value.sctpCapabilities = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.protocol = reader.readInt32(); if (count == 1) return value;
            value.sctpCapabilities = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcSelectProtocolReq | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcSelectProtocolReq | null)[] | null {
        return reader.readArray(reader => VcSelectProtocolReq.deserializeCore(reader));
    }
}
