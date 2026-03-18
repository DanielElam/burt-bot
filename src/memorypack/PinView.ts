import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { UserView } from "./UserView.js";
import { AssetView } from "./AssetView.js";

export class PinView {
    pinId: string | null;
    pinnedBy: UserView | null;
    originalPinId: string | null;
    originalPoster: UserView | null;
    createdAt: Date;
    pinnedAt: Date;
    title: string | null;
    description: string | null;
    assets: (AssetView | null)[] | null;

    constructor() {
        this.pinId = null;
        this.pinnedBy = null;
        this.originalPinId = null;
        this.originalPoster = null;
        this.createdAt = new Date(0);
        this.pinnedAt = new Date(0);
        this.title = null;
        this.description = null;
        this.assets = null;

    }

    static serialize(value: PinView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PinView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(9);
        writer.writeString(value.pinId);
        UserView.serializeCore(writer, value.pinnedBy);
        writer.writeString(value.originalPinId);
        UserView.serializeCore(writer, value.originalPoster);
        writer.writeDate(value.createdAt);
        writer.writeDate(value.pinnedAt);
        writer.writeString(value.title);
        writer.writeString(value.description);
        writer.writeArray(value.assets, (writer, x) => AssetView.serializeCore(writer, x));

    }

    static serializeArray(value: (PinView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PinView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PinView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PinView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PinView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PinView();
        if (count == 9) {
            value.pinId = reader.readString();
            value.pinnedBy = UserView.deserializeCore(reader);
            value.originalPinId = reader.readString();
            value.originalPoster = UserView.deserializeCore(reader);
            value.createdAt = reader.readDate();
            value.pinnedAt = reader.readDate();
            value.title = reader.readString();
            value.description = reader.readString();
            value.assets = reader.readArray(reader => AssetView.deserializeCore(reader));

        }
        else if (count > 9) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.pinId = reader.readString(); if (count == 1) return value;
            value.pinnedBy = UserView.deserializeCore(reader); if (count == 2) return value;
            value.originalPinId = reader.readString(); if (count == 3) return value;
            value.originalPoster = UserView.deserializeCore(reader); if (count == 4) return value;
            value.createdAt = reader.readDate(); if (count == 5) return value;
            value.pinnedAt = reader.readDate(); if (count == 6) return value;
            value.title = reader.readString(); if (count == 7) return value;
            value.description = reader.readString(); if (count == 8) return value;
            value.assets = reader.readArray(reader => AssetView.deserializeCore(reader)); if (count == 9) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PinView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PinView | null)[] | null {
        return reader.readArray(reader => PinView.deserializeCore(reader));
    }
}
