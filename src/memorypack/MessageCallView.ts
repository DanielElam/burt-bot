import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MessageCallView {
    participants: (string | null)[] | null;
    endedAt: Date | null;

    constructor() {
        this.participants = null;
        this.endedAt = null;

    }

    static serialize(value: MessageCallView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageCallView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeArray(value.participants, (writer, x) => writer.writeString(x));
        writer.writeNullableDate(value.endedAt);

    }

    static serializeArray(value: (MessageCallView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageCallView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageCallView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageCallView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageCallView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageCallView();
        if (count == 2) {
            value.participants = reader.readArray(reader => reader.readString());
            value.endedAt = reader.readNullableDate();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.participants = reader.readArray(reader => reader.readString()); if (count == 1) return value;
            value.endedAt = reader.readNullableDate(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageCallView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageCallView | null)[] | null {
        return reader.readArray(reader => MessageCallView.deserializeCore(reader));
    }
}
