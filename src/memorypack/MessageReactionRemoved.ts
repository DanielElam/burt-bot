import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { EmoteView } from "./EmoteView.js";

export class MessageReactionRemoved implements IGatewayEvent {
    channelId: string | null;
    messageId: string | null;
    userId: string | null;
    emote: EmoteView | null;
    count: number;

    constructor() {
        this.channelId = null;
        this.messageId = null;
        this.userId = null;
        this.emote = null;
        this.count = 0;

    }

    static serialize(value: MessageReactionRemoved | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageReactionRemoved | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.channelId);
        writer.writeString(value.messageId);
        writer.writeString(value.userId);
        EmoteView.serializeCore(writer, value.emote);
        writer.writeInt32(value.count);

    }

    static serializeArray(value: (MessageReactionRemoved | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageReactionRemoved | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageReactionRemoved.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageReactionRemoved | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageReactionRemoved | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageReactionRemoved();
        if (count == 5) {
            value.channelId = reader.readString();
            value.messageId = reader.readString();
            value.userId = reader.readString();
            value.emote = EmoteView.deserializeCore(reader);
            value.count = reader.readInt32();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.messageId = reader.readString(); if (count == 2) return value;
            value.userId = reader.readString(); if (count == 3) return value;
            value.emote = EmoteView.deserializeCore(reader); if (count == 4) return value;
            value.count = reader.readInt32(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageReactionRemoved | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageReactionRemoved | null)[] | null {
        return reader.readArray(reader => MessageReactionRemoved.deserializeCore(reader));
    }
}
