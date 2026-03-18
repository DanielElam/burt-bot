import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class EmoteView {
    emoteId: string | null;
    emojiUnicode: string | null;
    url: string | null;
    animated: boolean;
    createdAt: Date;
    clanId: string | null;
    name: string | null;
    creatorId: string | null;
    originalUrl: string | null;
    cropX: number | null;
    cropY: number | null;
    cropWidth: number | null;
    cropHeight: number | null;

    constructor() {
        this.emoteId = null;
        this.emojiUnicode = null;
        this.url = null;
        this.animated = false;
        this.createdAt = new Date(0);
        this.clanId = null;
        this.name = null;
        this.creatorId = null;
        this.originalUrl = null;
        this.cropX = null;
        this.cropY = null;
        this.cropWidth = null;
        this.cropHeight = null;

    }

    static serialize(value: EmoteView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: EmoteView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(13);
        writer.writeString(value.emoteId);
        writer.writeString(value.emojiUnicode);
        writer.writeString(value.url);
        writer.writeBoolean(value.animated);
        writer.writeDate(value.createdAt);
        writer.writeString(value.clanId);
        writer.writeString(value.name);
        writer.writeString(value.creatorId);
        writer.writeString(value.originalUrl);
        writer.writeNullableInt32(value.cropX);
        writer.writeNullableInt32(value.cropY);
        writer.writeNullableInt32(value.cropWidth);
        writer.writeNullableInt32(value.cropHeight);

    }

    static serializeArray(value: (EmoteView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (EmoteView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => EmoteView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): EmoteView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): EmoteView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new EmoteView();
        if (count == 13) {
            value.emoteId = reader.readString();
            value.emojiUnicode = reader.readString();
            value.url = reader.readString();
            value.animated = reader.readBoolean();
            value.createdAt = reader.readDate();
            value.clanId = reader.readString();
            value.name = reader.readString();
            value.creatorId = reader.readString();
            value.originalUrl = reader.readString();
            value.cropX = reader.readNullableInt32();
            value.cropY = reader.readNullableInt32();
            value.cropWidth = reader.readNullableInt32();
            value.cropHeight = reader.readNullableInt32();

        }
        else if (count > 13) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.emoteId = reader.readString(); if (count == 1) return value;
            value.emojiUnicode = reader.readString(); if (count == 2) return value;
            value.url = reader.readString(); if (count == 3) return value;
            value.animated = reader.readBoolean(); if (count == 4) return value;
            value.createdAt = reader.readDate(); if (count == 5) return value;
            value.clanId = reader.readString(); if (count == 6) return value;
            value.name = reader.readString(); if (count == 7) return value;
            value.creatorId = reader.readString(); if (count == 8) return value;
            value.originalUrl = reader.readString(); if (count == 9) return value;
            value.cropX = reader.readNullableInt32(); if (count == 10) return value;
            value.cropY = reader.readNullableInt32(); if (count == 11) return value;
            value.cropWidth = reader.readNullableInt32(); if (count == 12) return value;
            value.cropHeight = reader.readNullableInt32(); if (count == 13) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (EmoteView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (EmoteView | null)[] | null {
        return reader.readArray(reader => EmoteView.deserializeCore(reader));
    }
}
