import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { AssetView } from "./AssetView.js";

export class MessageStickerView {
    stickerId: string | null;
    name: string | null;
    asset: AssetView | null;

    constructor() {
        this.stickerId = null;
        this.name = null;
        this.asset = null;

    }

    static serialize(value: MessageStickerView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageStickerView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.stickerId);
        writer.writeString(value.name);
        AssetView.serializeCore(writer, value.asset);

    }

    static serializeArray(value: (MessageStickerView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageStickerView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageStickerView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageStickerView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageStickerView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageStickerView();
        if (count == 3) {
            value.stickerId = reader.readString();
            value.name = reader.readString();
            value.asset = AssetView.deserializeCore(reader);

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.stickerId = reader.readString(); if (count == 1) return value;
            value.name = reader.readString(); if (count == 2) return value;
            value.asset = AssetView.deserializeCore(reader); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageStickerView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageStickerView | null)[] | null {
        return reader.readArray(reader => MessageStickerView.deserializeCore(reader));
    }
}
