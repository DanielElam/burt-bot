import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { IMessageComponent } from "./IMessageComponent.js";
import { MediaGalleryItem } from "./MediaGalleryItem.js";

export class MediaGalleryMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    items: (MediaGalleryItem | null)[] | null;

    constructor() {
        this.type = 0;
        this.id = null;
        this.items = null;

    }

    static serialize(value: MediaGalleryMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MediaGalleryMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        writer.writeArray(value.items, (writer, x) => MediaGalleryItem.serializeCore(writer, x));

    }

    static serializeArray(value: (MediaGalleryMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MediaGalleryMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MediaGalleryMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MediaGalleryMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MediaGalleryMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MediaGalleryMessageComponent();
        if (count == 3) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.items = reader.readArray(reader => MediaGalleryItem.deserializeCore(reader));

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.items = reader.readArray(reader => MediaGalleryItem.deserializeCore(reader)); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MediaGalleryMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MediaGalleryMessageComponent | null)[] | null {
        return reader.readArray(reader => MediaGalleryMessageComponent.deserializeCore(reader));
    }
}
