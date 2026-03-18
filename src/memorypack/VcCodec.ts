import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class VcCodec {
    name: string | null;
    type: string | null;
    priority: number;
    payloadType: number;
    rtxPayloadType: number | null;
    encode: boolean | null;
    decode: boolean | null;

    constructor() {
        this.name = null;
        this.type = null;
        this.priority = 0;
        this.payloadType = 0;
        this.rtxPayloadType = null;
        this.encode = null;
        this.decode = null;

    }

    static serialize(value: VcCodec | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcCodec | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(7);
        writer.writeString(value.name);
        writer.writeString(value.type);
        writer.writeInt32(value.priority);
        writer.writeInt32(value.payloadType);
        writer.writeNullableInt32(value.rtxPayloadType);
        writer.writeNullableBoolean(value.encode);
        writer.writeNullableBoolean(value.decode);

    }

    static serializeArray(value: (VcCodec | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcCodec | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcCodec.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcCodec | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcCodec | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcCodec();
        if (count == 7) {
            value.name = reader.readString();
            value.type = reader.readString();
            value.priority = reader.readInt32();
            value.payloadType = reader.readInt32();
            value.rtxPayloadType = reader.readNullableInt32();
            value.encode = reader.readNullableBoolean();
            value.decode = reader.readNullableBoolean();

        }
        else if (count > 7) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.name = reader.readString(); if (count == 1) return value;
            value.type = reader.readString(); if (count == 2) return value;
            value.priority = reader.readInt32(); if (count == 3) return value;
            value.payloadType = reader.readInt32(); if (count == 4) return value;
            value.rtxPayloadType = reader.readNullableInt32(); if (count == 5) return value;
            value.encode = reader.readNullableBoolean(); if (count == 6) return value;
            value.decode = reader.readNullableBoolean(); if (count == 7) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcCodec | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcCodec | null)[] | null {
        return reader.readArray(reader => VcCodec.deserializeCore(reader));
    }
}
