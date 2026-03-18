import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PlaceMediaType } from "./PlaceMediaType.js";
import { AssetView } from "./AssetView.js";

export class PlaceMediaView {
    mediaId: string | null;
    asset: AssetView | null;
    type: PlaceMediaType;
    position: number;
    caption: string | null;

    constructor() {
        this.mediaId = null;
        this.asset = null;
        this.type = 0;
        this.position = 0;
        this.caption = null;

    }

    static serialize(value: PlaceMediaView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PlaceMediaView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.mediaId);
        AssetView.serializeCore(writer, value.asset);
        writer.writeInt32(value.type);
        writer.writeInt32(value.position);
        writer.writeString(value.caption);

    }

    static serializeArray(value: (PlaceMediaView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PlaceMediaView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PlaceMediaView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PlaceMediaView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PlaceMediaView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PlaceMediaView();
        if (count == 5) {
            value.mediaId = reader.readString();
            value.asset = AssetView.deserializeCore(reader);
            value.type = reader.readInt32();
            value.position = reader.readInt32();
            value.caption = reader.readString();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.mediaId = reader.readString(); if (count == 1) return value;
            value.asset = AssetView.deserializeCore(reader); if (count == 2) return value;
            value.type = reader.readInt32(); if (count == 3) return value;
            value.position = reader.readInt32(); if (count == 4) return value;
            value.caption = reader.readString(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PlaceMediaView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PlaceMediaView | null)[] | null {
        return reader.readArray(reader => PlaceMediaView.deserializeCore(reader));
    }
}
