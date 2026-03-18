import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class IconView {
    emojiUnicode: string | null;
    emoteId: string | null;

    constructor() {
        this.emojiUnicode = null;
        this.emoteId = null;

    }

    static serialize(value: IconView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: IconView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.emojiUnicode);
        writer.writeString(value.emoteId);

    }

    static serializeArray(value: (IconView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (IconView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => IconView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): IconView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): IconView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new IconView();
        if (count == 2) {
            value.emojiUnicode = reader.readString();
            value.emoteId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.emojiUnicode = reader.readString(); if (count == 1) return value;
            value.emoteId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (IconView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (IconView | null)[] | null {
        return reader.readArray(reader => IconView.deserializeCore(reader));
    }
}
