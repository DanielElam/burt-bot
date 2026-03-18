import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class BoundElement {
    id: string | null;
    type: string | null;

    constructor() {
        this.id = null;
        this.type = null;

    }

    static serialize(value: BoundElement | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: BoundElement | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.id);
        writer.writeString(value.type);

    }

    static serializeArray(value: (BoundElement | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (BoundElement | null)[] | null): void {
        writer.writeArray(value, (writer, x) => BoundElement.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): BoundElement | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): BoundElement | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new BoundElement();
        if (count == 2) {
            value.id = reader.readString();
            value.type = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.id = reader.readString(); if (count == 1) return value;
            value.type = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (BoundElement | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (BoundElement | null)[] | null {
        return reader.readArray(reader => BoundElement.deserializeCore(reader));
    }
}
