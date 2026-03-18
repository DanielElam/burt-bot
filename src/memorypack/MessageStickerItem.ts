import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MessageStickerItem {
    stickerId: string | null;
    name: string | null;
    rotation: number;
    x: number;
    y: number;
    width: number;
    height: number;

    constructor() {
        this.stickerId = null;
        this.name = null;
        this.rotation = 0;
        this.x = 0;
        this.y = 0;
        this.width = 0;
        this.height = 0;

    }

    static serialize(value: MessageStickerItem | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageStickerItem | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(7);
        writer.writeString(value.stickerId);
        writer.writeString(value.name);
        writer.writeFloat32(value.rotation);
        writer.writeFloat32(value.x);
        writer.writeFloat32(value.y);
        writer.writeFloat32(value.width);
        writer.writeFloat32(value.height);

    }

    static serializeArray(value: (MessageStickerItem | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageStickerItem | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageStickerItem.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageStickerItem | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageStickerItem | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageStickerItem();
        if (count == 7) {
            value.stickerId = reader.readString();
            value.name = reader.readString();
            value.rotation = reader.readFloat32();
            value.x = reader.readFloat32();
            value.y = reader.readFloat32();
            value.width = reader.readFloat32();
            value.height = reader.readFloat32();

        }
        else if (count > 7) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.stickerId = reader.readString(); if (count == 1) return value;
            value.name = reader.readString(); if (count == 2) return value;
            value.rotation = reader.readFloat32(); if (count == 3) return value;
            value.x = reader.readFloat32(); if (count == 4) return value;
            value.y = reader.readFloat32(); if (count == 5) return value;
            value.width = reader.readFloat32(); if (count == 6) return value;
            value.height = reader.readFloat32(); if (count == 7) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageStickerItem | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageStickerItem | null)[] | null {
        return reader.readArray(reader => MessageStickerItem.deserializeCore(reader));
    }
}
