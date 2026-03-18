import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { VcMediaKind } from "./VcMediaKind.js";
import { VcStreamResolution } from "./VcStreamResolution.js";

export class VcStreamObject {
    kind: VcMediaKind;
    rid: string | null;
    quality: number | null;
    active: boolean | null;
    maxBitrate: number | null;
    maxFramerate: number | null;
    maxResolution: VcStreamResolution | null;
    ssrc: number | null;
    rtxSsrc: number | null;

    constructor() {
        this.kind = 0;
        this.rid = null;
        this.quality = null;
        this.active = null;
        this.maxBitrate = null;
        this.maxFramerate = null;
        this.maxResolution = null;
        this.ssrc = null;
        this.rtxSsrc = null;

    }

    static serialize(value: VcStreamObject | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcStreamObject | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(9);
        writer.writeInt32(value.kind);
        writer.writeString(value.rid);
        writer.writeNullableInt32(value.quality);
        writer.writeNullableBoolean(value.active);
        writer.writeNullableInt32(value.maxBitrate);
        writer.writeNullableInt32(value.maxFramerate);
        VcStreamResolution.serializeCore(writer, value.maxResolution);
        writer.writeNullableInt32(value.ssrc);
        writer.writeNullableInt32(value.rtxSsrc);

    }

    static serializeArray(value: (VcStreamObject | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcStreamObject | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcStreamObject.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcStreamObject | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcStreamObject | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcStreamObject();
        if (count == 9) {
            value.kind = reader.readInt32();
            value.rid = reader.readString();
            value.quality = reader.readNullableInt32();
            value.active = reader.readNullableBoolean();
            value.maxBitrate = reader.readNullableInt32();
            value.maxFramerate = reader.readNullableInt32();
            value.maxResolution = VcStreamResolution.deserializeCore(reader);
            value.ssrc = reader.readNullableInt32();
            value.rtxSsrc = reader.readNullableInt32();

        }
        else if (count > 9) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.kind = reader.readInt32(); if (count == 1) return value;
            value.rid = reader.readString(); if (count == 2) return value;
            value.quality = reader.readNullableInt32(); if (count == 3) return value;
            value.active = reader.readNullableBoolean(); if (count == 4) return value;
            value.maxBitrate = reader.readNullableInt32(); if (count == 5) return value;
            value.maxFramerate = reader.readNullableInt32(); if (count == 6) return value;
            value.maxResolution = VcStreamResolution.deserializeCore(reader); if (count == 7) return value;
            value.ssrc = reader.readNullableInt32(); if (count == 8) return value;
            value.rtxSsrc = reader.readNullableInt32(); if (count == 9) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcStreamObject | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcStreamObject | null)[] | null {
        return reader.readArray(reader => VcStreamObject.deserializeCore(reader));
    }
}
