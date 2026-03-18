import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IceParameters } from "./IceParameters.js";
import { IceCandidate } from "./IceCandidate.js";
import { DtlsParameters } from "./DtlsParameters.js";
import { SctpParameters } from "./SctpParameters.js";

export class VcTransportDetails {
    participantId: string | null;
    id: string | null;
    ip: string | null;
    port: number;
    rtcpPort: number | null;
    iceParameters: IceParameters | null;
    iceCandidates: (IceCandidate | null)[] | null;
    dtlsParameters: DtlsParameters | null;
    sctpParameters: SctpParameters | null;

    constructor() {
        this.participantId = null;
        this.id = null;
        this.ip = null;
        this.port = 0;
        this.rtcpPort = null;
        this.iceParameters = null;
        this.iceCandidates = null;
        this.dtlsParameters = null;
        this.sctpParameters = null;

    }

    static serialize(value: VcTransportDetails | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcTransportDetails | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(9);
        writer.writeString(value.participantId);
        writer.writeString(value.id);
        writer.writeString(value.ip);
        writer.writeInt32(value.port);
        writer.writeNullableUint16(value.rtcpPort);
        IceParameters.serializeCore(writer, value.iceParameters);
        writer.writeArray(value.iceCandidates, (writer, x) => IceCandidate.serializeCore(writer, x));
        DtlsParameters.serializeCore(writer, value.dtlsParameters);
        SctpParameters.serializeCore(writer, value.sctpParameters);

    }

    static serializeArray(value: (VcTransportDetails | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcTransportDetails | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcTransportDetails.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcTransportDetails | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcTransportDetails | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcTransportDetails();
        if (count == 9) {
            value.participantId = reader.readString();
            value.id = reader.readString();
            value.ip = reader.readString();
            value.port = reader.readInt32();
            value.rtcpPort = reader.readNullableUint16();
            value.iceParameters = IceParameters.deserializeCore(reader);
            value.iceCandidates = reader.readArray(reader => IceCandidate.deserializeCore(reader));
            value.dtlsParameters = DtlsParameters.deserializeCore(reader);
            value.sctpParameters = SctpParameters.deserializeCore(reader);

        }
        else if (count > 9) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.participantId = reader.readString(); if (count == 1) return value;
            value.id = reader.readString(); if (count == 2) return value;
            value.ip = reader.readString(); if (count == 3) return value;
            value.port = reader.readInt32(); if (count == 4) return value;
            value.rtcpPort = reader.readNullableUint16(); if (count == 5) return value;
            value.iceParameters = IceParameters.deserializeCore(reader); if (count == 6) return value;
            value.iceCandidates = reader.readArray(reader => IceCandidate.deserializeCore(reader)); if (count == 7) return value;
            value.dtlsParameters = DtlsParameters.deserializeCore(reader); if (count == 8) return value;
            value.sctpParameters = SctpParameters.deserializeCore(reader); if (count == 9) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcTransportDetails | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcTransportDetails | null)[] | null {
        return reader.readArray(reader => VcTransportDetails.deserializeCore(reader));
    }
}
