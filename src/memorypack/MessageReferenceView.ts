import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageReferenceType } from "./MessageReferenceType.js";
import { MessageForwardMask } from "./MessageForwardMask.js";

export class MessageReferenceView {
    type: MessageReferenceType;
    messageId: string | null;
    channelId: string | null;
    clanId: string | null;
    failIfNotExists: boolean | null;
    forwardMask: MessageForwardMask | null;

    constructor() {
        this.type = 0;
        this.messageId = null;
        this.channelId = null;
        this.clanId = null;
        this.failIfNotExists = null;
        this.forwardMask = null;

    }

    static serialize(value: MessageReferenceView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageReferenceView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeInt32(value.type);
        writer.writeString(value.messageId);
        writer.writeString(value.channelId);
        writer.writeString(value.clanId);
        writer.writeNullableBoolean(value.failIfNotExists);
        MessageForwardMask.serializeCore(writer, value.forwardMask);

    }

    static serializeArray(value: (MessageReferenceView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageReferenceView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageReferenceView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageReferenceView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageReferenceView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageReferenceView();
        if (count == 6) {
            value.type = reader.readInt32();
            value.messageId = reader.readString();
            value.channelId = reader.readString();
            value.clanId = reader.readString();
            value.failIfNotExists = reader.readNullableBoolean();
            value.forwardMask = MessageForwardMask.deserializeCore(reader);

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.messageId = reader.readString(); if (count == 2) return value;
            value.channelId = reader.readString(); if (count == 3) return value;
            value.clanId = reader.readString(); if (count == 4) return value;
            value.failIfNotExists = reader.readNullableBoolean(); if (count == 5) return value;
            value.forwardMask = MessageForwardMask.deserializeCore(reader); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageReferenceView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageReferenceView | null)[] | null {
        return reader.readArray(reader => MessageReferenceView.deserializeCore(reader));
    }
}
