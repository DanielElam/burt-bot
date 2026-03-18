import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class MessageUpdated implements IGatewayEvent {
    channelId: string | null;
    messageId: string | null;
    content: string | null;
    modifiedAt: Date;

    constructor() {
        this.channelId = null;
        this.messageId = null;
        this.content = null;
        this.modifiedAt = new Date(0);

    }

    static serialize(value: MessageUpdated | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageUpdated | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.channelId);
        writer.writeString(value.messageId);
        writer.writeString(value.content);
        writer.writeDate(value.modifiedAt);

    }

    static serializeArray(value: (MessageUpdated | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageUpdated | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageUpdated.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageUpdated | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageUpdated | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageUpdated();
        if (count == 4) {
            value.channelId = reader.readString();
            value.messageId = reader.readString();
            value.content = reader.readString();
            value.modifiedAt = reader.readDate();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.messageId = reader.readString(); if (count == 2) return value;
            value.content = reader.readString(); if (count == 3) return value;
            value.modifiedAt = reader.readDate(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageUpdated | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageUpdated | null)[] | null {
        return reader.readArray(reader => MessageUpdated.deserializeCore(reader));
    }
}
