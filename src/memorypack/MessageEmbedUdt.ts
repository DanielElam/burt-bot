import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageEmbedObjectMask } from "./MessageEmbedObjectMask.js";
import { MessageEmbedFooterUdt } from "./MessageEmbedFooterUdt.js";
import { MessageEmbedObjectUdt } from "./MessageEmbedObjectUdt.js";
import { MessageEmbedProviderUdt } from "./MessageEmbedProviderUdt.js";
import { MessageEmbedAuthorUdt } from "./MessageEmbedAuthorUdt.js";
import { MessageEmbedFieldUdt } from "./MessageEmbedFieldUdt.js";

export class MessageEmbedUdt {
    title: string | null;
    type: string | null;
    description: string | null;
    url: string | null;
    timestamp: Date;
    colour: number;
    footer: MessageEmbedFooterUdt | null;
    image: MessageEmbedObjectUdt | null;
    thumbnail: MessageEmbedObjectUdt | null;
    video: MessageEmbedObjectUdt | null;
    provider: MessageEmbedProviderUdt | null;
    author: MessageEmbedAuthorUdt | null;
    fields: (MessageEmbedFieldUdt | null)[] | null;
    embedObjectMask: MessageEmbedObjectMask;

    constructor() {
        this.title = null;
        this.type = null;
        this.description = null;
        this.url = null;
        this.timestamp = new Date(0);
        this.colour = 0;
        this.footer = null;
        this.image = null;
        this.thumbnail = null;
        this.video = null;
        this.provider = null;
        this.author = null;
        this.fields = null;
        this.embedObjectMask = 0;

    }

    static serialize(value: MessageEmbedUdt | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageEmbedUdt | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(14);
        writer.writeString(value.title);
        writer.writeString(value.type);
        writer.writeString(value.description);
        writer.writeString(value.url);
        writer.writeDate(value.timestamp);
        writer.writeInt32(value.colour);
        MessageEmbedFooterUdt.serializeCore(writer, value.footer);
        MessageEmbedObjectUdt.serializeCore(writer, value.image);
        MessageEmbedObjectUdt.serializeCore(writer, value.thumbnail);
        MessageEmbedObjectUdt.serializeCore(writer, value.video);
        MessageEmbedProviderUdt.serializeCore(writer, value.provider);
        MessageEmbedAuthorUdt.serializeCore(writer, value.author);
        writer.writeArray(value.fields, (writer, x) => MessageEmbedFieldUdt.serializeCore(writer, x));
        writer.writeInt32(value.embedObjectMask);

    }

    static serializeArray(value: (MessageEmbedUdt | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageEmbedUdt | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageEmbedUdt.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageEmbedUdt | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageEmbedUdt | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageEmbedUdt();
        if (count == 14) {
            value.title = reader.readString();
            value.type = reader.readString();
            value.description = reader.readString();
            value.url = reader.readString();
            value.timestamp = reader.readDate();
            value.colour = reader.readInt32();
            value.footer = MessageEmbedFooterUdt.deserializeCore(reader);
            value.image = MessageEmbedObjectUdt.deserializeCore(reader);
            value.thumbnail = MessageEmbedObjectUdt.deserializeCore(reader);
            value.video = MessageEmbedObjectUdt.deserializeCore(reader);
            value.provider = MessageEmbedProviderUdt.deserializeCore(reader);
            value.author = MessageEmbedAuthorUdt.deserializeCore(reader);
            value.fields = reader.readArray(reader => MessageEmbedFieldUdt.deserializeCore(reader));
            value.embedObjectMask = reader.readInt32();

        }
        else if (count > 14) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.title = reader.readString(); if (count == 1) return value;
            value.type = reader.readString(); if (count == 2) return value;
            value.description = reader.readString(); if (count == 3) return value;
            value.url = reader.readString(); if (count == 4) return value;
            value.timestamp = reader.readDate(); if (count == 5) return value;
            value.colour = reader.readInt32(); if (count == 6) return value;
            value.footer = MessageEmbedFooterUdt.deserializeCore(reader); if (count == 7) return value;
            value.image = MessageEmbedObjectUdt.deserializeCore(reader); if (count == 8) return value;
            value.thumbnail = MessageEmbedObjectUdt.deserializeCore(reader); if (count == 9) return value;
            value.video = MessageEmbedObjectUdt.deserializeCore(reader); if (count == 10) return value;
            value.provider = MessageEmbedProviderUdt.deserializeCore(reader); if (count == 11) return value;
            value.author = MessageEmbedAuthorUdt.deserializeCore(reader); if (count == 12) return value;
            value.fields = reader.readArray(reader => MessageEmbedFieldUdt.deserializeCore(reader)); if (count == 13) return value;
            value.embedObjectMask = reader.readInt32(); if (count == 14) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageEmbedUdt | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageEmbedUdt | null)[] | null {
        return reader.readArray(reader => MessageEmbedUdt.deserializeCore(reader));
    }
}
