import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { UserView } from "./UserView.js";

export class CollectionCollaboratorView {
    userId: string | null;
    invitedByUserId: string | null;
    acceptedAt: Date | null;
    createdAt: Date;
    user: UserView | null;

    constructor() {
        this.userId = null;
        this.invitedByUserId = null;
        this.acceptedAt = null;
        this.createdAt = new Date(0);
        this.user = null;

    }

    static serialize(value: CollectionCollaboratorView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CollectionCollaboratorView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.userId);
        writer.writeString(value.invitedByUserId);
        writer.writeNullableDate(value.acceptedAt);
        writer.writeDate(value.createdAt);
        UserView.serializeCore(writer, value.user);

    }

    static serializeArray(value: (CollectionCollaboratorView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CollectionCollaboratorView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CollectionCollaboratorView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CollectionCollaboratorView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CollectionCollaboratorView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CollectionCollaboratorView();
        if (count == 5) {
            value.userId = reader.readString();
            value.invitedByUserId = reader.readString();
            value.acceptedAt = reader.readNullableDate();
            value.createdAt = reader.readDate();
            value.user = UserView.deserializeCore(reader);

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.userId = reader.readString(); if (count == 1) return value;
            value.invitedByUserId = reader.readString(); if (count == 2) return value;
            value.acceptedAt = reader.readNullableDate(); if (count == 3) return value;
            value.createdAt = reader.readDate(); if (count == 4) return value;
            value.user = UserView.deserializeCore(reader); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CollectionCollaboratorView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CollectionCollaboratorView | null)[] | null {
        return reader.readArray(reader => CollectionCollaboratorView.deserializeCore(reader));
    }
}
