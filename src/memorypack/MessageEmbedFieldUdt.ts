import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MessageEmbedFieldUdt {
    name: string | null;
    value: string | null;
    inline: boolean;

    constructor() {
        this.name = null;
        this.value = null;
        this.inline = false;

    }

    static serialize(value: MessageEmbedFieldUdt | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageEmbedFieldUdt | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.name);
        writer.writeString(value.value);
        writer.writeBoolean(value.inline);

    }

    static serializeArray(value: (MessageEmbedFieldUdt | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageEmbedFieldUdt | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageEmbedFieldUdt.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageEmbedFieldUdt | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageEmbedFieldUdt | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageEmbedFieldUdt();
        if (count == 3) {
            value.name = reader.readString();
            value.value = reader.readString();
            value.inline = reader.readBoolean();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.name = reader.readString(); if (count == 1) return value;
            value.value = reader.readString(); if (count == 2) return value;
            value.inline = reader.readBoolean(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageEmbedFieldUdt | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageEmbedFieldUdt | null)[] | null {
        return reader.readArray(reader => MessageEmbedFieldUdt.deserializeCore(reader));
    }
}
