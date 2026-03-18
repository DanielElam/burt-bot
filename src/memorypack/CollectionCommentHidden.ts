import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class CollectionCommentHidden implements IGatewayEvent {
    collectionId: string | null;
    commentId: string | null;

    constructor() {
        this.collectionId = null;
        this.commentId = null;

    }

    static serialize(value: CollectionCommentHidden | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionCommentHidden | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.collectionId);
        writer.writeString(value.commentId);

    }

    static serializeArray(value: (CollectionCommentHidden | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionCommentHidden | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionCommentHidden.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionCommentHidden | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionCommentHidden | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionCommentHidden();
        if (count == 2) {
            value.collectionId = reader.readString();
            value.commentId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collectionId = reader.readString(); if (count == 1) return value;
            value.commentId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionCommentHidden | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionCommentHidden | null)[] | null {
        return reader.readArray(reader => CollectionCommentHidden.deserializeCore(reader));
    }
}
