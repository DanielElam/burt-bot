import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { RelationshipType } from "./RelationshipType.js";

export class RelationshipView {
    relationshipType: RelationshipType;
    userIgnored: boolean | null;
    isSpamRequest: boolean | null;
    nickname: string | null;
    strangerRequest: boolean | null;
    mutual: boolean | null;
    followYou: boolean | null;
    followMe: boolean | null;

    constructor() {
        this.relationshipType = 0;
        this.userIgnored = null;
        this.isSpamRequest = null;
        this.nickname = null;
        this.strangerRequest = null;
        this.mutual = null;
        this.followYou = null;
        this.followMe = null;

    }

    static serialize(value: RelationshipView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: RelationshipView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(8);
        writer.writeInt32(value.relationshipType);
        writer.writeNullableBoolean(value.userIgnored);
        writer.writeNullableBoolean(value.isSpamRequest);
        writer.writeString(value.nickname);
        writer.writeNullableBoolean(value.strangerRequest);
        writer.writeNullableBoolean(value.mutual);
        writer.writeNullableBoolean(value.followYou);
        writer.writeNullableBoolean(value.followMe);

    }

    static serializeArray(value: (RelationshipView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (RelationshipView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => RelationshipView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): RelationshipView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): RelationshipView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new RelationshipView();
        if (count == 8) {
            value.relationshipType = reader.readInt32();
            value.userIgnored = reader.readNullableBoolean();
            value.isSpamRequest = reader.readNullableBoolean();
            value.nickname = reader.readString();
            value.strangerRequest = reader.readNullableBoolean();
            value.mutual = reader.readNullableBoolean();
            value.followYou = reader.readNullableBoolean();
            value.followMe = reader.readNullableBoolean();

        }
        else if (count > 8) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.relationshipType = reader.readInt32(); if (count == 1) return value;
            value.userIgnored = reader.readNullableBoolean(); if (count == 2) return value;
            value.isSpamRequest = reader.readNullableBoolean(); if (count == 3) return value;
            value.nickname = reader.readString(); if (count == 4) return value;
            value.strangerRequest = reader.readNullableBoolean(); if (count == 5) return value;
            value.mutual = reader.readNullableBoolean(); if (count == 6) return value;
            value.followYou = reader.readNullableBoolean(); if (count == 7) return value;
            value.followMe = reader.readNullableBoolean(); if (count == 8) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (RelationshipView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (RelationshipView | null)[] | null {
        return reader.readArray(reader => RelationshipView.deserializeCore(reader));
    }
}
