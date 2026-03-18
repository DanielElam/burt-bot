import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class CollectionSectionView {
    sectionId: string | null;
    name: string | null;
    sortOrder: number;
    createdAt: Date;

    constructor() {
        this.sectionId = null;
        this.name = null;
        this.sortOrder = 0;
        this.createdAt = new Date(0);

    }

    static serialize(value: CollectionSectionView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionSectionView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.sectionId);
        writer.writeString(value.name);
        writer.writeInt32(value.sortOrder);
        writer.writeDate(value.createdAt);

    }

    static serializeArray(value: (CollectionSectionView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionSectionView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionSectionView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionSectionView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionSectionView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionSectionView();
        if (count == 4) {
            value.sectionId = reader.readString();
            value.name = reader.readString();
            value.sortOrder = reader.readInt32();
            value.createdAt = reader.readDate();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.sectionId = reader.readString(); if (count == 1) return value;
            value.name = reader.readString(); if (count == 2) return value;
            value.sortOrder = reader.readInt32(); if (count == 3) return value;
            value.createdAt = reader.readDate(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionSectionView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionSectionView | null)[] | null {
        return reader.readArray(reader => CollectionSectionView.deserializeCore(reader));
    }
}
