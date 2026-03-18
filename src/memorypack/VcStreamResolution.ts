import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { VcStreamResolutionType } from "./VcStreamResolutionType.js";

export class VcStreamResolution {
    type: VcStreamResolutionType;
    width: number;
    height: number;

    constructor() {
        this.type = 0;
        this.width = 0;
        this.height = 0;

    }

    static serialize(value: VcStreamResolution | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcStreamResolution | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeInt32(value.type);
        writer.writeInt32(value.width);
        writer.writeInt32(value.height);

    }

    static serializeArray(value: (VcStreamResolution | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcStreamResolution | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcStreamResolution.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcStreamResolution | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcStreamResolution | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcStreamResolution();
        if (count == 3) {
            value.type = reader.readInt32();
            value.width = reader.readInt32();
            value.height = reader.readInt32();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.width = reader.readInt32(); if (count == 2) return value;
            value.height = reader.readInt32(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcStreamResolution | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcStreamResolution | null)[] | null {
        return reader.readArray(reader => VcStreamResolution.deserializeCore(reader));
    }
}
