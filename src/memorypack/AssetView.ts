import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { AssetType } from "./AssetType.js";
import { ModerationInfo } from "./ModerationInfo.js";

export class AssetView {
    assetId: string | null;
    userId: string | null;
    fileName: string | null;
    fileHash: string | null;
    contentType: string | null;
    contentLength: number | null;
    width: number | null;
    height: number | null;
    duration: number | null;
    ephemeral: boolean | null;
    spoiler: boolean | null;
    extraData: Map<string | null, string | null> | null;
    objectStoreBucket: string | null;
    objectStoreVersion: number;
    assetType: AssetType;
    modifiedAt: Date;
    publicUrl: string | null;
    thumbHash: string | null;
    moderationInfo: ModerationInfo | null;

    constructor() {
        this.assetId = null;
        this.userId = null;
        this.fileName = null;
        this.fileHash = null;
        this.contentType = null;
        this.contentLength = null;
        this.width = null;
        this.height = null;
        this.duration = null;
        this.ephemeral = null;
        this.spoiler = null;
        this.extraData = null;
        this.objectStoreBucket = null;
        this.objectStoreVersion = 0;
        this.assetType = 0;
        this.modifiedAt = new Date(0);
        this.publicUrl = null;
        this.thumbHash = null;
        this.moderationInfo = null;

    }

    static serialize(value: AssetView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: AssetView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(19);
        writer.writeString(value.assetId);
        writer.writeString(value.userId);
        writer.writeString(value.fileName);
        writer.writeString(value.fileHash);
        writer.writeString(value.contentType);
        writer.writeNullableUint32(value.contentLength);
        writer.writeNullableInt32(value.width);
        writer.writeNullableInt32(value.height);
        writer.writeNullableInt32(value.duration);
        writer.writeNullableBoolean(value.ephemeral);
        writer.writeNullableBoolean(value.spoiler);
        writer.writeMap(value.extraData, (writer, x) => writer.writeString(x), (writer, x) => writer.writeString(x));
        writer.writeString(value.objectStoreBucket);
        writer.writeInt32(value.objectStoreVersion);
        writer.writeInt32(value.assetType);
        writer.writeDate(value.modifiedAt);
        writer.writeString(value.publicUrl);
        writer.writeString(value.thumbHash);
        ModerationInfo.serializeCore(writer, value.moderationInfo);

    }

    static serializeArray(value: (AssetView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (AssetView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => AssetView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): AssetView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): AssetView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new AssetView();
        if (count == 19) {
            value.assetId = reader.readString();
            value.userId = reader.readString();
            value.fileName = reader.readString();
            value.fileHash = reader.readString();
            value.contentType = reader.readString();
            value.contentLength = reader.readNullableUint32();
            value.width = reader.readNullableInt32();
            value.height = reader.readNullableInt32();
            value.duration = reader.readNullableInt32();
            value.ephemeral = reader.readNullableBoolean();
            value.spoiler = reader.readNullableBoolean();
            value.extraData = reader.readMap(reader => reader.readString(), reader => reader.readString());
            value.objectStoreBucket = reader.readString();
            value.objectStoreVersion = reader.readInt32();
            value.assetType = reader.readInt32();
            value.modifiedAt = reader.readDate();
            value.publicUrl = reader.readString();
            value.thumbHash = reader.readString();
            value.moderationInfo = ModerationInfo.deserializeCore(reader);

        }
        else if (count > 19) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.assetId = reader.readString(); if (count == 1) return value;
            value.userId = reader.readString(); if (count == 2) return value;
            value.fileName = reader.readString(); if (count == 3) return value;
            value.fileHash = reader.readString(); if (count == 4) return value;
            value.contentType = reader.readString(); if (count == 5) return value;
            value.contentLength = reader.readNullableUint32(); if (count == 6) return value;
            value.width = reader.readNullableInt32(); if (count == 7) return value;
            value.height = reader.readNullableInt32(); if (count == 8) return value;
            value.duration = reader.readNullableInt32(); if (count == 9) return value;
            value.ephemeral = reader.readNullableBoolean(); if (count == 10) return value;
            value.spoiler = reader.readNullableBoolean(); if (count == 11) return value;
            value.extraData = reader.readMap(reader => reader.readString(), reader => reader.readString()); if (count == 12) return value;
            value.objectStoreBucket = reader.readString(); if (count == 13) return value;
            value.objectStoreVersion = reader.readInt32(); if (count == 14) return value;
            value.assetType = reader.readInt32(); if (count == 15) return value;
            value.modifiedAt = reader.readDate(); if (count == 16) return value;
            value.publicUrl = reader.readString(); if (count == 17) return value;
            value.thumbHash = reader.readString(); if (count == 18) return value;
            value.moderationInfo = ModerationInfo.deserializeCore(reader); if (count == 19) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (AssetView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (AssetView | null)[] | null {
        return reader.readArray(reader => AssetView.deserializeCore(reader));
    }
}
