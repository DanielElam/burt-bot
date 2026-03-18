import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ProfileView } from "./ProfileView.js";
import { RelationshipView } from "./RelationshipView.js";
import { UsernameHistoryEntryView } from "./UsernameHistoryEntryView.js";

export class UserView {
    username: string | null;
    joinedAt: Date | null;
    userId: string | null;
    mainProfile: ProfileView | null;
    clanProfile: ProfileView | null;
    birthday: string | null;
    features: bigint;
    myRelationship: RelationshipView | null;
    status: string | null;
    friends: (UserView | null)[] | null;
    dMChannelId: string | null;
    mbtiType: string | null;
    usernameHistory: (UsernameHistoryEntryView | null)[] | null;
    onlineStatus: string | null;
    isBot: boolean;

    constructor() {
        this.username = null;
        this.joinedAt = null;
        this.userId = null;
        this.mainProfile = null;
        this.clanProfile = null;
        this.birthday = null;
        this.features = 0n;
        this.myRelationship = null;
        this.status = null;
        this.friends = null;
        this.dMChannelId = null;
        this.mbtiType = null;
        this.usernameHistory = null;
        this.onlineStatus = null;
        this.isBot = false;

    }

    static serialize(value: UserView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UserView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(15);
        writer.writeString(value.username);
        writer.writeNullableDate(value.joinedAt);
        writer.writeString(value.userId);
        ProfileView.serializeCore(writer, value.mainProfile);
        ProfileView.serializeCore(writer, value.clanProfile);
        writer.writeString(value.birthday);
        writer.writeInt64(value.features);
        RelationshipView.serializeCore(writer, value.myRelationship);
        writer.writeString(value.status);
        writer.writeArray(value.friends, (writer, x) => UserView.serializeCore(writer, x));
        writer.writeString(value.dMChannelId);
        writer.writeString(value.mbtiType);
        writer.writeArray(value.usernameHistory, (writer, x) => UsernameHistoryEntryView.serializeCore(writer, x));
        writer.writeString(value.onlineStatus);
        writer.writeBoolean(value.isBot);

    }

    static serializeArray(value: (UserView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UserView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UserView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UserView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UserView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UserView();
        if (count == 15) {
            value.username = reader.readString();
            value.joinedAt = reader.readNullableDate();
            value.userId = reader.readString();
            value.mainProfile = ProfileView.deserializeCore(reader);
            value.clanProfile = ProfileView.deserializeCore(reader);
            value.birthday = reader.readString();
            value.features = reader.readInt64();
            value.myRelationship = RelationshipView.deserializeCore(reader);
            value.status = reader.readString();
            value.friends = reader.readArray(reader => UserView.deserializeCore(reader));
            value.dMChannelId = reader.readString();
            value.mbtiType = reader.readString();
            value.usernameHistory = reader.readArray(reader => UsernameHistoryEntryView.deserializeCore(reader));
            value.onlineStatus = reader.readString();
            value.isBot = reader.readBoolean();

        }
        else if (count > 15) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.username = reader.readString(); if (count == 1) return value;
            value.joinedAt = reader.readNullableDate(); if (count == 2) return value;
            value.userId = reader.readString(); if (count == 3) return value;
            value.mainProfile = ProfileView.deserializeCore(reader); if (count == 4) return value;
            value.clanProfile = ProfileView.deserializeCore(reader); if (count == 5) return value;
            value.birthday = reader.readString(); if (count == 6) return value;
            value.features = reader.readInt64(); if (count == 7) return value;
            value.myRelationship = RelationshipView.deserializeCore(reader); if (count == 8) return value;
            value.status = reader.readString(); if (count == 9) return value;
            value.friends = reader.readArray(reader => UserView.deserializeCore(reader)); if (count == 10) return value;
            value.dMChannelId = reader.readString(); if (count == 11) return value;
            value.mbtiType = reader.readString(); if (count == 12) return value;
            value.usernameHistory = reader.readArray(reader => UsernameHistoryEntryView.deserializeCore(reader)); if (count == 13) return value;
            value.onlineStatus = reader.readString(); if (count == 14) return value;
            value.isBot = reader.readBoolean(); if (count == 15) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UserView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UserView | null)[] | null {
        return reader.readArray(reader => UserView.deserializeCore(reader));
    }
}
