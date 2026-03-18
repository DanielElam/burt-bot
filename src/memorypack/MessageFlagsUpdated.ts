import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class MessageFlagsUpdated implements IGatewayEvent {
    channelId: string | null;
    messageId: string | null;
    flags: number;

    constructor() {
        this.channelId = null;
        this.messageId = null;
        this.flags = 0;

    }

    static serialize(value: MessageFlagsUpdated | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageFlagsUpdated | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.channelId);
        writer.writeString(value.messageId);
        writer.writeInt32(value.flags);

    }

    static serializeArray(value: (MessageFlagsUpdated | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageFlagsUpdated | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageFlagsUpdated.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageFlagsUpdated | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageFlagsUpdated | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageFlagsUpdated();
        if (count == 3) {
            value.channelId = reader.readString();
            value.messageId = reader.readString();
            value.flags = reader.readInt32();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.messageId = reader.readString(); if (count == 2) return value;
            value.flags = reader.readInt32(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageFlagsUpdated | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageFlagsUpdated | null)[] | null {
        return reader.readArray(reader => MessageFlagsUpdated.deserializeCore(reader));
    }
}
