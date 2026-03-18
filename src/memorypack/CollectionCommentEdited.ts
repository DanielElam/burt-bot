import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { CollectionCommentView } from "./CollectionCommentView.js";

export class CollectionCommentEdited implements IGatewayEvent {
    collectionId: string | null;
    comment: CollectionCommentView | null;

    constructor() {
        this.collectionId = null;
        this.comment = null;

    }

    static serialize(value: CollectionCommentEdited | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionCommentEdited | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.collectionId);
        CollectionCommentView.serializeCore(writer, value.comment);

    }

    static serializeArray(value: (CollectionCommentEdited | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionCommentEdited | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionCommentEdited.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionCommentEdited | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionCommentEdited | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionCommentEdited();
        if (count == 2) {
            value.collectionId = reader.readString();
            value.comment = CollectionCommentView.deserializeCore(reader);

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collectionId = reader.readString(); if (count == 1) return value;
            value.comment = CollectionCommentView.deserializeCore(reader); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionCommentEdited | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionCommentEdited | null)[] | null {
        return reader.readArray(reader => CollectionCommentEdited.deserializeCore(reader));
    }
}
