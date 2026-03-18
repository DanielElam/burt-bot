import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { VcEncryptionMode } from "./VcEncryptionMode.js";

export class VcProtocolData {
    address: string | null;
    port: number;
    mode: VcEncryptionMode;
    data: string | null;

    constructor() {
        this.address = null;
        this.port = 0;
        this.mode = 0;
        this.data = null;

    }

    static serialize(value: VcProtocolData | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcProtocolData | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.address);
        writer.writeInt32(value.port);
        writer.writeInt32(value.mode);
        writer.writeString(value.data);

    }

    static serializeArray(value: (VcProtocolData | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcProtocolData | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcProtocolData.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcProtocolData | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcProtocolData | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcProtocolData();
        if (count == 4) {
            value.address = reader.readString();
            value.port = reader.readInt32();
            value.mode = reader.readInt32();
            value.data = reader.readString();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.address = reader.readString(); if (count == 1) return value;
            value.port = reader.readInt32(); if (count == 2) return value;
            value.mode = reader.readInt32(); if (count == 3) return value;
            value.data = reader.readString(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcProtocolData | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcProtocolData | null)[] | null {
        return reader.readArray(reader => VcProtocolData.deserializeCore(reader));
    }
}
