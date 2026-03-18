import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { CollectionItemType } from "./CollectionItemType.js";

export class CollectionItemView {
    collectionItemId: string | null;
    itemType: CollectionItemType;
    referenceId: string | null;
    note: string | null;
    sortOrder: number;
    isGhost: boolean;
    sectionId: string | null;
    addedByUserId: string | null;
    createdAt: Date;

    constructor() {
        this.collectionItemId = null;
        this.itemType = 0;
        this.referenceId = null;
        this.note = null;
        this.sortOrder = 0;
        this.isGhost = false;
        this.sectionId = null;
        this.addedByUserId = null;
        this.createdAt = new Date(0);

    }

    static serialize(value: CollectionItemView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionItemView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(9);
        writer.writeString(value.collectionItemId);
        writer.writeInt32(value.itemType);
        writer.writeString(value.referenceId);
        writer.writeString(value.note);
        writer.writeInt32(value.sortOrder);
        writer.writeBoolean(value.isGhost);
        writer.writeString(value.sectionId);
        writer.writeString(value.addedByUserId);
        writer.writeDate(value.createdAt);

    }

    static serializeArray(value: (CollectionItemView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionItemView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionItemView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionItemView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionItemView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionItemView();
        if (count == 9) {
            value.collectionItemId = reader.readString();
            value.itemType = reader.readInt32();
            value.referenceId = reader.readString();
            value.note = reader.readString();
            value.sortOrder = reader.readInt32();
            value.isGhost = reader.readBoolean();
            value.sectionId = reader.readString();
            value.addedByUserId = reader.readString();
            value.createdAt = reader.readDate();

        }
        else if (count > 9) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collectionItemId = reader.readString(); if (count == 1) return value;
            value.itemType = reader.readInt32(); if (count == 2) return value;
            value.referenceId = reader.readString(); if (count == 3) return value;
            value.note = reader.readString(); if (count == 4) return value;
            value.sortOrder = reader.readInt32(); if (count == 5) return value;
            value.isGhost = reader.readBoolean(); if (count == 6) return value;
            value.sectionId = reader.readString(); if (count == 7) return value;
            value.addedByUserId = reader.readString(); if (count == 8) return value;
            value.createdAt = reader.readDate(); if (count == 9) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionItemView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionItemView | null)[] | null {
        return reader.readArray(reader => CollectionItemView.deserializeCore(reader));
    }
}
