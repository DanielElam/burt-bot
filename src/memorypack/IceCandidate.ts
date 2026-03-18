import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { TransportProtocol } from "./TransportProtocol.js";
import { IceCandidateType } from "./IceCandidateType.js";
import { IceCandidateTcpType } from "./IceCandidateTcpType.js";

export class IceCandidate {
    foundation: string | null;
    priority: number;
    address: string | null;
    protocol: TransportProtocol;
    port: number;
    type: IceCandidateType;
    tcpType: number | null;

    constructor() {
        this.foundation = null;
        this.priority = 0;
        this.address = null;
        this.protocol = 0;
        this.port = 0;
        this.type = 0;
        this.tcpType = null;

    }

    static serialize(value: IceCandidate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: IceCandidate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(7);
        writer.writeString(value.foundation);
        writer.writeUint32(value.priority);
        writer.writeString(value.address);
        writer.writeUint8(value.protocol);
        writer.writeUint16(value.port);
        writer.writeUint8(value.type);
        writer.writeNullableUint8(value.tcpType);

    }

    static serializeArray(value: (IceCandidate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (IceCandidate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => IceCandidate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): IceCandidate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): IceCandidate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new IceCandidate();
        if (count == 7) {
            value.foundation = reader.readString();
            value.priority = reader.readUint32();
            value.address = reader.readString();
            value.protocol = reader.readUint8();
            value.port = reader.readUint16();
            value.type = reader.readUint8();
            value.tcpType = reader.readNullableUint8();

        }
        else if (count > 7) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.foundation = reader.readString(); if (count == 1) return value;
            value.priority = reader.readUint32(); if (count == 2) return value;
            value.address = reader.readString(); if (count == 3) return value;
            value.protocol = reader.readUint8(); if (count == 4) return value;
            value.port = reader.readUint16(); if (count == 5) return value;
            value.type = reader.readUint8(); if (count == 6) return value;
            value.tcpType = reader.readNullableUint8(); if (count == 7) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (IceCandidate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (IceCandidate | null)[] | null {
        return reader.readArray(reader => IceCandidate.deserializeCore(reader));
    }
}
