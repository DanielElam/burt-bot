import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { InviteType } from "./InviteType.js";
import { ChannelView } from "./ChannelView.js";
import { ClanView } from "./ClanView.js";
import { UserView } from "./UserView.js";
import { ClanScheduledEventView } from "./ClanScheduledEventView.js";

export class InviteView {
    code: string | null;
    type: InviteType;
    channel: ChannelView | null;
    clan: ClanView | null;
    targetUser: UserView | null;
    inviter: UserView | null;
    approximateMemberCount: number | null;
    approximatePresenceCount: number | null;
    expiresAt: Date;
    clanScheduledEvent: ClanScheduledEventView | null;
    newMember: boolean | null;
    showVerificationForm: boolean | null;
    isNicknameChangeable: boolean | null;

    constructor() {
        this.code = null;
        this.type = 0;
        this.channel = null;
        this.clan = null;
        this.targetUser = null;
        this.inviter = null;
        this.approximateMemberCount = null;
        this.approximatePresenceCount = null;
        this.expiresAt = new Date(0);
        this.clanScheduledEvent = null;
        this.newMember = null;
        this.showVerificationForm = null;
        this.isNicknameChangeable = null;

    }

    static serialize(value: InviteView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: InviteView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(13);
        writer.writeString(value.code);
        writer.writeInt32(value.type);
        ChannelView.serializeCore(writer, value.channel);
        ClanView.serializeCore(writer, value.clan);
        UserView.serializeCore(writer, value.targetUser);
        UserView.serializeCore(writer, value.inviter);
        writer.writeNullableInt32(value.approximateMemberCount);
        writer.writeNullableInt32(value.approximatePresenceCount);
        writer.writeDate(value.expiresAt);
        ClanScheduledEventView.serializeCore(writer, value.clanScheduledEvent);
        writer.writeNullableBoolean(value.newMember);
        writer.writeNullableBoolean(value.showVerificationForm);
        writer.writeNullableBoolean(value.isNicknameChangeable);

    }

    static serializeArray(value: (InviteView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (InviteView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => InviteView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): InviteView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): InviteView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new InviteView();
        if (count == 13) {
            value.code = reader.readString();
            value.type = reader.readInt32();
            value.channel = ChannelView.deserializeCore(reader);
            value.clan = ClanView.deserializeCore(reader);
            value.targetUser = UserView.deserializeCore(reader);
            value.inviter = UserView.deserializeCore(reader);
            value.approximateMemberCount = reader.readNullableInt32();
            value.approximatePresenceCount = reader.readNullableInt32();
            value.expiresAt = reader.readDate();
            value.clanScheduledEvent = ClanScheduledEventView.deserializeCore(reader);
            value.newMember = reader.readNullableBoolean();
            value.showVerificationForm = reader.readNullableBoolean();
            value.isNicknameChangeable = reader.readNullableBoolean();

        }
        else if (count > 13) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.code = reader.readString(); if (count == 1) return value;
            value.type = reader.readInt32(); if (count == 2) return value;
            value.channel = ChannelView.deserializeCore(reader); if (count == 3) return value;
            value.clan = ClanView.deserializeCore(reader); if (count == 4) return value;
            value.targetUser = UserView.deserializeCore(reader); if (count == 5) return value;
            value.inviter = UserView.deserializeCore(reader); if (count == 6) return value;
            value.approximateMemberCount = reader.readNullableInt32(); if (count == 7) return value;
            value.approximatePresenceCount = reader.readNullableInt32(); if (count == 8) return value;
            value.expiresAt = reader.readDate(); if (count == 9) return value;
            value.clanScheduledEvent = ClanScheduledEventView.deserializeCore(reader); if (count == 10) return value;
            value.newMember = reader.readNullableBoolean(); if (count == 11) return value;
            value.showVerificationForm = reader.readNullableBoolean(); if (count == 12) return value;
            value.isNicknameChangeable = reader.readNullableBoolean(); if (count == 13) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (InviteView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (InviteView | null)[] | null {
        return reader.readArray(reader => InviteView.deserializeCore(reader));
    }
}
