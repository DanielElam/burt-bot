import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { RoundnessType } from "./RoundnessType.js";

export class Roundness {
    type: RoundnessType;
    value: number | null;

    constructor() {
        this.type = 0;
        this.value = null;

    }

    static serialize(value: Roundness | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: Roundness | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeInt32(value.type);
        writer.writeNullableFloat64(value.value);

    }

    static serializeArray(value: (Roundness | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (Roundness | null)[] | null): void {
        writer.writeArray(value, (writer, x) => Roundness.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): Roundness | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): Roundness | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new Roundness();
        if (count == 2) {
            value.type = reader.readInt32();
            value.value = reader.readNullableFloat64();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.value = reader.readNullableFloat64(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (Roundness | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (Roundness | null)[] | null {
        return reader.readArray(reader => Roundness.deserializeCore(reader));
    }
}
