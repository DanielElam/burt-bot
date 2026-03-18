import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class MessageDeleted implements IGatewayEvent {
    channelId: string | null;
    messageId: string | null;
    newLastMessageId: string | null;

    constructor() {
        this.channelId = null;
        this.messageId = null;
        this.newLastMessageId = null;

    }

    static serialize(value: MessageDeleted | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageDeleted | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.channelId);
        writer.writeString(value.messageId);
        writer.writeString(value.newLastMessageId);

    }

    static serializeArray(value: (MessageDeleted | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageDeleted | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageDeleted.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageDeleted | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageDeleted | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageDeleted();
        if (count == 3) {
            value.channelId = reader.readString();
            value.messageId = reader.readString();
            value.newLastMessageId = reader.readString();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.messageId = reader.readString(); if (count == 2) return value;
            value.newLastMessageId = reader.readString(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageDeleted | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageDeleted | null)[] | null {
        return reader.readArray(reader => MessageDeleted.deserializeCore(reader));
    }
}
