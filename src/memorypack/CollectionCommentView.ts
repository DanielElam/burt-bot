import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { UserView } from "./UserView.js";
import { ReactionView } from "./ReactionView.js";

export class CollectionCommentView {
    commentId: string | null;
    userId: string | null;
    content: string | null;
    createdAt: Date;
    editedAt: Date | null;
    author: UserView | null;
    parentCommentId: string | null;
    isHidden: boolean;
    hiddenByUsername: string | null;
    reactions: (ReactionView | null)[] | null;
    replyCount: number;

    constructor() {
        this.commentId = null;
        this.userId = null;
        this.content = null;
        this.createdAt = new Date(0);
        this.editedAt = null;
        this.author = null;
        this.parentCommentId = null;
        this.isHidden = false;
        this.hiddenByUsername = null;
        this.reactions = null;
        this.replyCount = 0;

    }

    static serialize(value: CollectionCommentView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionCommentView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(11);
        writer.writeString(value.commentId);
        writer.writeString(value.userId);
        writer.writeString(value.content);
        writer.writeDate(value.createdAt);
        writer.writeNullableDate(value.editedAt);
        UserView.serializeCore(writer, value.author);
        writer.writeString(value.parentCommentId);
        writer.writeBoolean(value.isHidden);
        writer.writeString(value.hiddenByUsername);
        writer.writeArray(value.reactions, (writer, x) => ReactionView.serializeCore(writer, x));
        writer.writeInt32(value.replyCount);

    }

    static serializeArray(value: (CollectionCommentView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionCommentView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionCommentView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionCommentView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionCommentView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionCommentView();
        if (count == 11) {
            value.commentId = reader.readString();
            value.userId = reader.readString();
            value.content = reader.readString();
            value.createdAt = reader.readDate();
            value.editedAt = reader.readNullableDate();
            value.author = UserView.deserializeCore(reader);
            value.parentCommentId = reader.readString();
            value.isHidden = reader.readBoolean();
            value.hiddenByUsername = reader.readString();
            value.reactions = reader.readArray(reader => ReactionView.deserializeCore(reader));
            value.replyCount = reader.readInt32();

        }
        else if (count > 11) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.commentId = reader.readString(); if (count == 1) return value;
            value.userId = reader.readString(); if (count == 2) return value;
            value.content = reader.readString(); if (count == 3) return value;
            value.createdAt = reader.readDate(); if (count == 4) return value;
            value.editedAt = reader.readNullableDate(); if (count == 5) return value;
            value.author = UserView.deserializeCore(reader); if (count == 6) return value;
            value.parentCommentId = reader.readString(); if (count == 7) return value;
            value.isHidden = reader.readBoolean(); if (count == 8) return value;
            value.hiddenByUsername = reader.readString(); if (count == 9) return value;
            value.reactions = reader.readArray(reader => ReactionView.deserializeCore(reader)); if (count == 10) return value;
            value.replyCount = reader.readInt32(); if (count == 11) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionCommentView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionCommentView | null)[] | null {
        return reader.readArray(reader => CollectionCommentView.deserializeCore(reader));
    }
}
