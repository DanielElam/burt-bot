import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class PointBinding {
    elementId: string | null;
    focus: number;
    gap: number;

    constructor() {
        this.elementId = null;
        this.focus = 0;
        this.gap = 0;

    }

    static serialize(value: PointBinding | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PointBinding | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.elementId);
        writer.writeFloat32(value.focus);
        writer.writeFloat32(value.gap);

    }

    static serializeArray(value: (PointBinding | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PointBinding | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PointBinding.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PointBinding | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PointBinding | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PointBinding();
        if (count == 3) {
            value.elementId = reader.readString();
            value.focus = reader.readFloat32();
            value.gap = reader.readFloat32();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.elementId = reader.readString(); if (count == 1) return value;
            value.focus = reader.readFloat32(); if (count == 2) return value;
            value.gap = reader.readFloat32(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PointBinding | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PointBinding | null)[] | null {
        return reader.readArray(reader => PointBinding.deserializeCore(reader));
    }
}
