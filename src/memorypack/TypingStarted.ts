import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class TypingStarted implements IGatewayEvent {
    channelId: string | null;
    userId: string | null;

    constructor() {
        this.channelId = null;
        this.userId = null;

    }

    static serialize(value: TypingStarted | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: TypingStarted | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.channelId);
        writer.writeString(value.userId);

    }

    static serializeArray(value: (TypingStarted | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (TypingStarted | null)[] | null): void {
        writer.writeArray(value, (writer, x) => TypingStarted.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): TypingStarted | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): TypingStarted | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new TypingStarted();
        if (count == 2) {
            value.channelId = reader.readString();
            value.userId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.userId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (TypingStarted | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (TypingStarted | null)[] | null {
        return reader.readArray(reader => TypingStarted.deserializeCore(reader));
    }
}
