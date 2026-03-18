import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";

export class DefaultSelectValue {
    id: string | null;
    type: MessageComponentType;

    constructor() {
        this.id = null;
        this.type = 0;

    }

    static serialize(value: DefaultSelectValue | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: DefaultSelectValue | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.id);
        writer.writeInt32(value.type);

    }

    static serializeArray(value: (DefaultSelectValue | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (DefaultSelectValue | null)[] | null): void {
        writer.writeArray(value, (writer, x) => DefaultSelectValue.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): DefaultSelectValue | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): DefaultSelectValue | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new DefaultSelectValue();
        if (count == 2) {
            value.id = reader.readString();
            value.type = reader.readInt32();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.id = reader.readString(); if (count == 1) return value;
            value.type = reader.readInt32(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (DefaultSelectValue | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (DefaultSelectValue | null)[] | null {
        return reader.readArray(reader => DefaultSelectValue.deserializeCore(reader));
    }
}
