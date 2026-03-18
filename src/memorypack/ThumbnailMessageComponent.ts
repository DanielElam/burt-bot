import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { IMessageComponent } from "./IMessageComponent.js";
import { UnfurledMediaItem } from "./UnfurledMediaItem.js";

export class ThumbnailMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    media: UnfurledMediaItem | null;
    description: string | null;
    spoiler: boolean;

    constructor() {
        this.type = 0;
        this.id = null;
        this.media = null;
        this.description = null;
        this.spoiler = false;

    }

    static serialize(value: ThumbnailMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ThumbnailMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        UnfurledMediaItem.serializeCore(writer, value.media);
        writer.writeString(value.description);
        writer.writeBoolean(value.spoiler);

    }

    static serializeArray(value: (ThumbnailMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ThumbnailMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ThumbnailMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ThumbnailMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ThumbnailMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ThumbnailMessageComponent();
        if (count == 5) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.media = UnfurledMediaItem.deserializeCore(reader);
            value.description = reader.readString();
            value.spoiler = reader.readBoolean();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.media = UnfurledMediaItem.deserializeCore(reader); if (count == 3) return value;
            value.description = reader.readString(); if (count == 4) return value;
            value.spoiler = reader.readBoolean(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ThumbnailMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ThumbnailMessageComponent | null)[] | null {
        return reader.readArray(reader => ThumbnailMessageComponent.deserializeCore(reader));
    }
}
