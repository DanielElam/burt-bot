import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class CollectionCommentReactionUpdated implements IGatewayEvent {
    collectionId: string | null;
    commentId: string | null;
    emoteId: string | null;
    count: number;
    userId: string | null;
    added: boolean;

    constructor() {
        this.collectionId = null;
        this.commentId = null;
        this.emoteId = null;
        this.count = 0;
        this.userId = null;
        this.added = false;

    }

    static serialize(value: CollectionCommentReactionUpdated | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionCommentReactionUpdated | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeString(value.collectionId);
        writer.writeString(value.commentId);
        writer.writeString(value.emoteId);
        writer.writeInt32(value.count);
        writer.writeString(value.userId);
        writer.writeBoolean(value.added);

    }

    static serializeArray(value: (CollectionCommentReactionUpdated | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionCommentReactionUpdated | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionCommentReactionUpdated.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionCommentReactionUpdated | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionCommentReactionUpdated | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionCommentReactionUpdated();
        if (count == 6) {
            value.collectionId = reader.readString();
            value.commentId = reader.readString();
            value.emoteId = reader.readString();
            value.count = reader.readInt32();
            value.userId = reader.readString();
            value.added = reader.readBoolean();

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collectionId = reader.readString(); if (count == 1) return value;
            value.commentId = reader.readString(); if (count == 2) return value;
            value.emoteId = reader.readString(); if (count == 3) return value;
            value.count = reader.readInt32(); if (count == 4) return value;
            value.userId = reader.readString(); if (count == 5) return value;
            value.added = reader.readBoolean(); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionCommentReactionUpdated | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionCommentReactionUpdated | null)[] | null {
        return reader.readArray(reader => CollectionCommentReactionUpdated.deserializeCore(reader));
    }
}
