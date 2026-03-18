import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class MessagePinUpdated implements IGatewayEvent {
    channelId: string | null;
    messageId: string | null;
    pinned: boolean;

    constructor() {
        this.channelId = null;
        this.messageId = null;
        this.pinned = false;

    }

    static serialize(value: MessagePinUpdated | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessagePinUpdated | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.channelId);
        writer.writeString(value.messageId);
        writer.writeBoolean(value.pinned);

    }

    static serializeArray(value: (MessagePinUpdated | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessagePinUpdated | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessagePinUpdated.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessagePinUpdated | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessagePinUpdated | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessagePinUpdated();
        if (count == 3) {
            value.channelId = reader.readString();
            value.messageId = reader.readString();
            value.pinned = reader.readBoolean();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.messageId = reader.readString(); if (count == 2) return value;
            value.pinned = reader.readBoolean(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessagePinUpdated | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessagePinUpdated | null)[] | null {
        return reader.readArray(reader => MessagePinUpdated.deserializeCore(reader));
    }
}
