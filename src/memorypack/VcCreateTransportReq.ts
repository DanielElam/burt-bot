import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { VoiceServerProtocol } from "./VoiceServerProtocol.js";

export class VcCreateTransportReq {
    protocol: VoiceServerProtocol;
    forceTcp: boolean;
    producing: boolean;
    consuming: boolean;
    sctpCapabilities: string | null;

    constructor() {
        this.protocol = 0;
        this.forceTcp = false;
        this.producing = false;
        this.consuming = false;
        this.sctpCapabilities = null;

    }

    static serialize(value: VcCreateTransportReq | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcCreateTransportReq | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeInt32(value.protocol);
        writer.writeBoolean(value.forceTcp);
        writer.writeBoolean(value.producing);
        writer.writeBoolean(value.consuming);
        writer.writeString(value.sctpCapabilities);

    }

    static serializeArray(value: (VcCreateTransportReq | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcCreateTransportReq | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcCreateTransportReq.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcCreateTransportReq | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcCreateTransportReq | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcCreateTransportReq();
        if (count == 5) {
            value.protocol = reader.readInt32();
            value.forceTcp = reader.readBoolean();
            value.producing = reader.readBoolean();
            value.consuming = reader.readBoolean();
            value.sctpCapabilities = reader.readString();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.protocol = reader.readInt32(); if (count == 1) return value;
            value.forceTcp = reader.readBoolean(); if (count == 2) return value;
            value.producing = reader.readBoolean(); if (count == 3) return value;
            value.consuming = reader.readBoolean(); if (count == 4) return value;
            value.sctpCapabilities = reader.readString(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcCreateTransportReq | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcCreateTransportReq | null)[] | null {
        return reader.readArray(reader => VcCreateTransportReq.deserializeCore(reader));
    }
}
