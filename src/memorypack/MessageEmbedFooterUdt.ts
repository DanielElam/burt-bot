import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MessageEmbedFooterUdt {
    text: string | null;
    iconUrl: string | null;

    constructor() {
        this.text = null;
        this.iconUrl = null;

    }

    static serialize(value: MessageEmbedFooterUdt | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageEmbedFooterUdt | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.text);
        writer.writeString(value.iconUrl);

    }

    static serializeArray(value: (MessageEmbedFooterUdt | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageEmbedFooterUdt | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageEmbedFooterUdt.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageEmbedFooterUdt | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageEmbedFooterUdt | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageEmbedFooterUdt();
        if (count == 2) {
            value.text = reader.readString();
            value.iconUrl = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.text = reader.readString(); if (count == 1) return value;
            value.iconUrl = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageEmbedFooterUdt | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageEmbedFooterUdt | null)[] | null {
        return reader.readArray(reader => MessageEmbedFooterUdt.deserializeCore(reader));
    }
}
