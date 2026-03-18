import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MessageEmbedProviderUdt {
    name: string | null;
    url: string | null;

    constructor() {
        this.name = null;
        this.url = null;

    }

    static serialize(value: MessageEmbedProviderUdt | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageEmbedProviderUdt | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.name);
        writer.writeString(value.url);

    }

    static serializeArray(value: (MessageEmbedProviderUdt | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageEmbedProviderUdt | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageEmbedProviderUdt.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageEmbedProviderUdt | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageEmbedProviderUdt | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageEmbedProviderUdt();
        if (count == 2) {
            value.name = reader.readString();
            value.url = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.name = reader.readString(); if (count == 1) return value;
            value.url = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageEmbedProviderUdt | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageEmbedProviderUdt | null)[] | null {
        return reader.readArray(reader => MessageEmbedProviderUdt.deserializeCore(reader));
    }
}
