import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MessageEmbedAuthorUdt {
    name: string | null;
    url: string | null;
    iconUrl: string | null;

    constructor() {
        this.name = null;
        this.url = null;
        this.iconUrl = null;

    }

    static serialize(value: MessageEmbedAuthorUdt | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageEmbedAuthorUdt | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.name);
        writer.writeString(value.url);
        writer.writeString(value.iconUrl);

    }

    static serializeArray(value: (MessageEmbedAuthorUdt | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageEmbedAuthorUdt | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageEmbedAuthorUdt.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageEmbedAuthorUdt | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageEmbedAuthorUdt | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageEmbedAuthorUdt();
        if (count == 3) {
            value.name = reader.readString();
            value.url = reader.readString();
            value.iconUrl = reader.readString();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.name = reader.readString(); if (count == 1) return value;
            value.url = reader.readString(); if (count == 2) return value;
            value.iconUrl = reader.readString(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageEmbedAuthorUdt | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageEmbedAuthorUdt | null)[] | null {
        return reader.readArray(reader => MessageEmbedAuthorUdt.deserializeCore(reader));
    }
}
