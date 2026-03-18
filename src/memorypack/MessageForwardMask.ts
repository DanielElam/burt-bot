import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MessageForwardMask {
    embedIndices: number[] | null;
    attachmentIds: (string | null)[] | null;

    constructor() {
        this.embedIndices = null;
        this.attachmentIds = null;

    }

    static serialize(value: MessageForwardMask | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageForwardMask | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeArray(value.embedIndices, (writer, x) => writer.writeInt32(x));
        writer.writeArray(value.attachmentIds, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (MessageForwardMask | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageForwardMask | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageForwardMask.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageForwardMask | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageForwardMask | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageForwardMask();
        if (count == 2) {
            value.embedIndices = reader.readArray(reader => reader.readInt32());
            value.attachmentIds = reader.readArray(reader => reader.readString());

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.embedIndices = reader.readArray(reader => reader.readInt32()); if (count == 1) return value;
            value.attachmentIds = reader.readArray(reader => reader.readString()); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageForwardMask | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageForwardMask | null)[] | null {
        return reader.readArray(reader => MessageForwardMask.deserializeCore(reader));
    }
}
