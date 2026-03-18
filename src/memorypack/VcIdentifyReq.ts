import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { VcStreamObject } from "./VcStreamObject.js";

export class VcIdentifyReq implements IGatewayEvent {
    clanId: string | null;
    channelId: string | null;
    userId: string | null;
    sessionId: string | null;
    token: string | null;
    video: boolean | null;
    streams: (VcStreamObject | null)[] | null;
    rtpCapabilitiesJson: string | null;
    sctpCapabilitiesJson: string | null;

    constructor() {
        this.clanId = null;
        this.channelId = null;
        this.userId = null;
        this.sessionId = null;
        this.token = null;
        this.video = null;
        this.streams = null;
        this.rtpCapabilitiesJson = null;
        this.sctpCapabilitiesJson = null;

    }

    static serialize(value: VcIdentifyReq | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcIdentifyReq | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(9);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        writer.writeString(value.userId);
        writer.writeString(value.sessionId);
        writer.writeString(value.token);
        writer.writeNullableBoolean(value.video);
        writer.writeArray(value.streams, (writer, x) => VcStreamObject.serializeCore(writer, x));
        writer.writeString(value.rtpCapabilitiesJson);
        writer.writeString(value.sctpCapabilitiesJson);

    }

    static serializeArray(value: (VcIdentifyReq | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcIdentifyReq | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcIdentifyReq.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcIdentifyReq | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcIdentifyReq | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcIdentifyReq();
        if (count == 9) {
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.userId = reader.readString();
            value.sessionId = reader.readString();
            value.token = reader.readString();
            value.video = reader.readNullableBoolean();
            value.streams = reader.readArray(reader => VcStreamObject.deserializeCore(reader));
            value.rtpCapabilitiesJson = reader.readString();
            value.sctpCapabilitiesJson = reader.readString();

        }
        else if (count > 9) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;
            value.userId = reader.readString(); if (count == 3) return value;
            value.sessionId = reader.readString(); if (count == 4) return value;
            value.token = reader.readString(); if (count == 5) return value;
            value.video = reader.readNullableBoolean(); if (count == 6) return value;
            value.streams = reader.readArray(reader => VcStreamObject.deserializeCore(reader)); if (count == 7) return value;
            value.rtpCapabilitiesJson = reader.readString(); if (count == 8) return value;
            value.sctpCapabilitiesJson = reader.readString(); if (count == 9) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcIdentifyReq | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcIdentifyReq | null)[] | null {
        return reader.readArray(reader => VcIdentifyReq.deserializeCore(reader));
    }
}
