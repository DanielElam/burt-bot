import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { CollectionView } from "./CollectionView.js";
import { CollectionSectionView } from "./CollectionSectionView.js";
import { CollectionItemView } from "./CollectionItemView.js";

export class CollectionDetailView {
    collection: CollectionView | null;
    sections: (CollectionSectionView | null)[] | null;
    items: (CollectionItemView | null)[] | null;

    constructor() {
        this.collection = null;
        this.sections = null;
        this.items = null;

    }

    static serialize(value: CollectionDetailView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionDetailView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        CollectionView.serializeCore(writer, value.collection);
        writer.writeArray(value.sections, (writer, x) => CollectionSectionView.serializeCore(writer, x));
        writer.writeArray(value.items, (writer, x) => CollectionItemView.serializeCore(writer, x));

    }

    static serializeArray(value: (CollectionDetailView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionDetailView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionDetailView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionDetailView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionDetailView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionDetailView();
        if (count == 3) {
            value.collection = CollectionView.deserializeCore(reader);
            value.sections = reader.readArray(reader => CollectionSectionView.deserializeCore(reader));
            value.items = reader.readArray(reader => CollectionItemView.deserializeCore(reader));

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collection = CollectionView.deserializeCore(reader); if (count == 1) return value;
            value.sections = reader.readArray(reader => CollectionSectionView.deserializeCore(reader)); if (count == 2) return value;
            value.items = reader.readArray(reader => CollectionItemView.deserializeCore(reader)); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionDetailView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionDetailView | null)[] | null {
        return reader.readArray(reader => CollectionDetailView.deserializeCore(reader));
    }
}
