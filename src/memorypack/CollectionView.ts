import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { CollectionVisibility } from "./CollectionVisibility.js";
import { CoverMode } from "./CoverMode.js";
import { UserView } from "./UserView.js";

export class CollectionView {
    collectionId: string | null;
    ownerId: string | null;
    name: string | null;
    description: string | null;
    visibility: CollectionVisibility;
    coverMode: CoverMode;
    itemCount: number;
    followerCount: number;
    likeCount: number;
    owner: UserView | null;
    isSuspended: boolean;
    createdAt: Date;
    updatedAt: Date;

    constructor() {
        this.collectionId = null;
        this.ownerId = null;
        this.name = null;
        this.description = null;
        this.visibility = 0;
        this.coverMode = 0;
        this.itemCount = 0;
        this.followerCount = 0;
        this.likeCount = 0;
        this.owner = null;
        this.isSuspended = false;
        this.createdAt = new Date(0);
        this.updatedAt = new Date(0);

    }

    static serialize(value: CollectionView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(13);
        writer.writeString(value.collectionId);
        writer.writeString(value.ownerId);
        writer.writeString(value.name);
        writer.writeString(value.description);
        writer.writeInt32(value.visibility);
        writer.writeInt32(value.coverMode);
        writer.writeInt32(value.itemCount);
        writer.writeInt32(value.followerCount);
        writer.writeInt32(value.likeCount);
        UserView.serializeCore(writer, value.owner);
        writer.writeBoolean(value.isSuspended);
        writer.writeDate(value.createdAt);
        writer.writeDate(value.updatedAt);

    }

    static serializeArray(value: (CollectionView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionView();
        if (count == 13) {
            value.collectionId = reader.readString();
            value.ownerId = reader.readString();
            value.name = reader.readString();
            value.description = reader.readString();
            value.visibility = reader.readInt32();
            value.coverMode = reader.readInt32();
            value.itemCount = reader.readInt32();
            value.followerCount = reader.readInt32();
            value.likeCount = reader.readInt32();
            value.owner = UserView.deserializeCore(reader);
            value.isSuspended = reader.readBoolean();
            value.createdAt = reader.readDate();
            value.updatedAt = reader.readDate();

        }
        else if (count > 13) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collectionId = reader.readString(); if (count == 1) return value;
            value.ownerId = reader.readString(); if (count == 2) return value;
            value.name = reader.readString(); if (count == 3) return value;
            value.description = reader.readString(); if (count == 4) return value;
            value.visibility = reader.readInt32(); if (count == 5) return value;
            value.coverMode = reader.readInt32(); if (count == 6) return value;
            value.itemCount = reader.readInt32(); if (count == 7) return value;
            value.followerCount = reader.readInt32(); if (count == 8) return value;
            value.likeCount = reader.readInt32(); if (count == 9) return value;
            value.owner = UserView.deserializeCore(reader); if (count == 10) return value;
            value.isSuspended = reader.readBoolean(); if (count == 11) return value;
            value.createdAt = reader.readDate(); if (count == 12) return value;
            value.updatedAt = reader.readDate(); if (count == 13) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionView | null)[] | null {
        return reader.readArray(reader => CollectionView.deserializeCore(reader));
    }
}
