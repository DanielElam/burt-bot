import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { UnfurledMediaItem } from "./UnfurledMediaItem.js";

export class MediaGalleryItem {
    media: UnfurledMediaItem | null;
    description: string | null;
    spoiler: boolean;

    constructor() {
        this.media = null;
        this.description = null;
        this.spoiler = false;

    }

    static serialize(value: MediaGalleryItem | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MediaGalleryItem | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        UnfurledMediaItem.serializeCore(writer, value.media);
        writer.writeString(value.description);
        writer.writeBoolean(value.spoiler);

    }

    static serializeArray(value: (MediaGalleryItem | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MediaGalleryItem | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MediaGalleryItem.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MediaGalleryItem | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MediaGalleryItem | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MediaGalleryItem();
        if (count == 3) {
            value.media = UnfurledMediaItem.deserializeCore(reader);
            value.description = reader.readString();
            value.spoiler = reader.readBoolean();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.media = UnfurledMediaItem.deserializeCore(reader); if (count == 1) return value;
            value.description = reader.readString(); if (count == 2) return value;
            value.spoiler = reader.readBoolean(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MediaGalleryItem | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MediaGalleryItem | null)[] | null {
        return reader.readArray(reader => MediaGalleryItem.deserializeCore(reader));
    }
}
