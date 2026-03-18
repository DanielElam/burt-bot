import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ForumTagView {
    id: string | null;
    name: string | null;
    moderated: boolean;
    emoteId: string | null;
    emojiUnicode: string | null;

    constructor() {
        this.id = null;
        this.name = null;
        this.moderated = false;
        this.emoteId = null;
        this.emojiUnicode = null;

    }

    static serialize(value: ForumTagView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ForumTagView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.id);
        writer.writeString(value.name);
        writer.writeBoolean(value.moderated);
        writer.writeString(value.emoteId);
        writer.writeString(value.emojiUnicode);

    }

    static serializeArray(value: (ForumTagView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ForumTagView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ForumTagView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ForumTagView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ForumTagView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ForumTagView();
        if (count == 5) {
            value.id = reader.readString();
            value.name = reader.readString();
            value.moderated = reader.readBoolean();
            value.emoteId = reader.readString();
            value.emojiUnicode = reader.readString();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.id = reader.readString(); if (count == 1) return value;
            value.name = reader.readString(); if (count == 2) return value;
            value.moderated = reader.readBoolean(); if (count == 3) return value;
            value.emoteId = reader.readString(); if (count == 4) return value;
            value.emojiUnicode = reader.readString(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ForumTagView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ForumTagView | null)[] | null {
        return reader.readArray(reader => ForumTagView.deserializeCore(reader));
    }
}
