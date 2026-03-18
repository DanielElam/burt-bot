import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MessageEmbedObjectUdt {
    url: string | null;
    width: number;
    height: number;
    thumbHash: string | null;

    constructor() {
        this.url = null;
        this.width = 0;
        this.height = 0;
        this.thumbHash = null;

    }

    static serialize(value: MessageEmbedObjectUdt | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageEmbedObjectUdt | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.url);
        writer.writeInt32(value.width);
        writer.writeInt32(value.height);
        writer.writeString(value.thumbHash);

    }

    static serializeArray(value: (MessageEmbedObjectUdt | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageEmbedObjectUdt | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageEmbedObjectUdt.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageEmbedObjectUdt | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageEmbedObjectUdt | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageEmbedObjectUdt();
        if (count == 4) {
            value.url = reader.readString();
            value.width = reader.readInt32();
            value.height = reader.readInt32();
            value.thumbHash = reader.readString();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.url = reader.readString(); if (count == 1) return value;
            value.width = reader.readInt32(); if (count == 2) return value;
            value.height = reader.readInt32(); if (count == 3) return value;
            value.thumbHash = reader.readString(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageEmbedObjectUdt | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageEmbedObjectUdt | null)[] | null {
        return reader.readArray(reader => MessageEmbedObjectUdt.deserializeCore(reader));
    }
}
