import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ChannelType } from "./ChannelType.js";
import { ChannelVideoQualityMode } from "./ChannelVideoQualityMode.js";
import { UserView } from "./UserView.js";
import { IconView } from "./IconView.js";
import { PermissionAllowDenyView } from "./PermissionAllowDenyView.js";
import { ForumTagView } from "./ForumTagView.js";

export class ChannelView {
    channelId: string | null;
    clanId: string | null;
    type: ChannelType;
    position: number | null;
    name: string | null;
    topic: string | null;
    nsfw: boolean;
    recipients: (UserView | null)[] | null;
    parentChannelId: string | null;
    icon: IconView | null;
    owner: UserView | null;
    applicationId: string | null;
    rtcRegion: string | null;
    videoQualityMode: number | null;
    memberCount: number;
    appliedTags: (string | null)[] | null;
    lastMessageId: string | null;
    firstMessageId: string | null;
    colour: number | null;
    permissionOverwrites: Map<string | null, PermissionAllowDenyView | null> | null;
    createdAt: Date | null;
    permissions: bigint | null;
    bitrate: number;
    test: number;
    lastReadMessageId: string | null;
    rateLimitPerUser: number | null;
    autoArchiveDuration: number;
    mentionCount: number;
    availableTags: (ForumTagView | null)[] | null;
    defaultForumLayout: number;
    defaultSortOrder: number;
    defaultTagSetting: number;
    defaultReactionEmoteId: string | null;
    defaultReactionEmoji: string | null;
    archived: boolean;
    locked: boolean;
    flags: number;
    defaultAutoArchiveDuration: number | null;
    defaultThreadRateLimitPerUser: number | null;
    messageCount: number;
    ownerId: string | null;

    constructor() {
        this.channelId = null;
        this.clanId = null;
        this.type = 0;
        this.position = null;
        this.name = null;
        this.topic = null;
        this.nsfw = false;
        this.recipients = null;
        this.parentChannelId = null;
        this.icon = null;
        this.owner = null;
        this.applicationId = null;
        this.rtcRegion = null;
        this.videoQualityMode = null;
        this.memberCount = 0;
        this.appliedTags = null;
        this.lastMessageId = null;
        this.firstMessageId = null;
        this.colour = null;
        this.permissionOverwrites = null;
        this.createdAt = null;
        this.permissions = null;
        this.bitrate = 0;
        this.test = 0;
        this.lastReadMessageId = null;
        this.rateLimitPerUser = null;
        this.autoArchiveDuration = 0;
        this.mentionCount = 0;
        this.availableTags = null;
        this.defaultForumLayout = 0;
        this.defaultSortOrder = 0;
        this.defaultTagSetting = 0;
        this.defaultReactionEmoteId = null;
        this.defaultReactionEmoji = null;
        this.archived = false;
        this.locked = false;
        this.flags = 0;
        this.defaultAutoArchiveDuration = null;
        this.defaultThreadRateLimitPerUser = null;
        this.messageCount = 0;
        this.ownerId = null;

    }

    static serialize(value: ChannelView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ChannelView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(41);
        writer.writeString(value.channelId);
        writer.writeString(value.clanId);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.position);
        writer.writeString(value.name);
        writer.writeString(value.topic);
        writer.writeBoolean(value.nsfw);
        writer.writeArray(value.recipients, (writer, x) => UserView.serializeCore(writer, x));
        writer.writeString(value.parentChannelId);
        IconView.serializeCore(writer, value.icon);
        UserView.serializeCore(writer, value.owner);
        writer.writeString(value.applicationId);
        writer.writeString(value.rtcRegion);
        writer.writeNullableInt32(value.videoQualityMode);
        writer.writeInt32(value.memberCount);
        writer.writeArray(value.appliedTags, (writer, x) => writer.writeString(x));
        writer.writeString(value.lastMessageId);
        writer.writeString(value.firstMessageId);
        writer.writeNullableInt32(value.colour);
        writer.writeMap(value.permissionOverwrites, (writer, x) => writer.writeString(x), (writer, x) => PermissionAllowDenyView.serializeCore(writer, x));
        writer.writeNullableDate(value.createdAt);
        writer.writeNullableInt64(value.permissions);
        writer.writeInt32(value.bitrate);
        writer.writeInt32(value.test);
        writer.writeString(value.lastReadMessageId);
        writer.writeNullableInt32(value.rateLimitPerUser);
        writer.writeInt32(value.autoArchiveDuration);
        writer.writeInt32(value.mentionCount);
        writer.writeArray(value.availableTags, (writer, x) => ForumTagView.serializeCore(writer, x));
        writer.writeInt32(value.defaultForumLayout);
        writer.writeInt32(value.defaultSortOrder);
        writer.writeInt32(value.defaultTagSetting);
        writer.writeString(value.defaultReactionEmoteId);
        writer.writeString(value.defaultReactionEmoji);
        writer.writeBoolean(value.archived);
        writer.writeBoolean(value.locked);
        writer.writeInt32(value.flags);
        writer.writeNullableInt32(value.defaultAutoArchiveDuration);
        writer.writeNullableInt32(value.defaultThreadRateLimitPerUser);
        writer.writeInt32(value.messageCount);
        writer.writeString(value.ownerId);

    }

    static serializeArray(value: (ChannelView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ChannelView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ChannelView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ChannelView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ChannelView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ChannelView();
        if (count == 41) {
            value.channelId = reader.readString();
            value.clanId = reader.readString();
            value.type = reader.readInt32();
            value.position = reader.readNullableInt32();
            value.name = reader.readString();
            value.topic = reader.readString();
            value.nsfw = reader.readBoolean();
            value.recipients = reader.readArray(reader => UserView.deserializeCore(reader));
            value.parentChannelId = reader.readString();
            value.icon = IconView.deserializeCore(reader);
            value.owner = UserView.deserializeCore(reader);
            value.applicationId = reader.readString();
            value.rtcRegion = reader.readString();
            value.videoQualityMode = reader.readNullableInt32();
            value.memberCount = reader.readInt32();
            value.appliedTags = reader.readArray(reader => reader.readString());
            value.lastMessageId = reader.readString();
            value.firstMessageId = reader.readString();
            value.colour = reader.readNullableInt32();
            value.permissionOverwrites = reader.readMap(reader => reader.readString(), reader => PermissionAllowDenyView.deserializeCore(reader));
            value.createdAt = reader.readNullableDate();
            value.permissions = reader.readNullableInt64();
            value.bitrate = reader.readInt32();
            value.test = reader.readInt32();
            value.lastReadMessageId = reader.readString();
            value.rateLimitPerUser = reader.readNullableInt32();
            value.autoArchiveDuration = reader.readInt32();
            value.mentionCount = reader.readInt32();
            value.availableTags = reader.readArray(reader => ForumTagView.deserializeCore(reader));
            value.defaultForumLayout = reader.readInt32();
            value.defaultSortOrder = reader.readInt32();
            value.defaultTagSetting = reader.readInt32();
            value.defaultReactionEmoteId = reader.readString();
            value.defaultReactionEmoji = reader.readString();
            value.archived = reader.readBoolean();
            value.locked = reader.readBoolean();
            value.flags = reader.readInt32();
            value.defaultAutoArchiveDuration = reader.readNullableInt32();
            value.defaultThreadRateLimitPerUser = reader.readNullableInt32();
            value.messageCount = reader.readInt32();
            value.ownerId = reader.readString();

        }
        else if (count > 41) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.clanId = reader.readString(); if (count == 2) return value;
            value.type = reader.readInt32(); if (count == 3) return value;
            value.position = reader.readNullableInt32(); if (count == 4) return value;
            value.name = reader.readString(); if (count == 5) return value;
            value.topic = reader.readString(); if (count == 6) return value;
            value.nsfw = reader.readBoolean(); if (count == 7) return value;
            value.recipients = reader.readArray(reader => UserView.deserializeCore(reader)); if (count == 8) return value;
            value.parentChannelId = reader.readString(); if (count == 9) return value;
            value.icon = IconView.deserializeCore(reader); if (count == 10) return value;
            value.owner = UserView.deserializeCore(reader); if (count == 11) return value;
            value.applicationId = reader.readString(); if (count == 12) return value;
            value.rtcRegion = reader.readString(); if (count == 13) return value;
            value.videoQualityMode = reader.readNullableInt32(); if (count == 14) return value;
            value.memberCount = reader.readInt32(); if (count == 15) return value;
            value.appliedTags = reader.readArray(reader => reader.readString()); if (count == 16) return value;
            value.lastMessageId = reader.readString(); if (count == 17) return value;
            value.firstMessageId = reader.readString(); if (count == 18) return value;
            value.colour = reader.readNullableInt32(); if (count == 19) return value;
            value.permissionOverwrites = reader.readMap(reader => reader.readString(), reader => PermissionAllowDenyView.deserializeCore(reader)); if (count == 20) return value;
            value.createdAt = reader.readNullableDate(); if (count == 21) return value;
            value.permissions = reader.readNullableInt64(); if (count == 22) return value;
            value.bitrate = reader.readInt32(); if (count == 23) return value;
            value.test = reader.readInt32(); if (count == 24) return value;
            value.lastReadMessageId = reader.readString(); if (count == 25) return value;
            value.rateLimitPerUser = reader.readNullableInt32(); if (count == 26) return value;
            value.autoArchiveDuration = reader.readInt32(); if (count == 27) return value;
            value.mentionCount = reader.readInt32(); if (count == 28) return value;
            value.availableTags = reader.readArray(reader => ForumTagView.deserializeCore(reader)); if (count == 29) return value;
            value.defaultForumLayout = reader.readInt32(); if (count == 30) return value;
            value.defaultSortOrder = reader.readInt32(); if (count == 31) return value;
            value.defaultTagSetting = reader.readInt32(); if (count == 32) return value;
            value.defaultReactionEmoteId = reader.readString(); if (count == 33) return value;
            value.defaultReactionEmoji = reader.readString(); if (count == 34) return value;
            value.archived = reader.readBoolean(); if (count == 35) return value;
            value.locked = reader.readBoolean(); if (count == 36) return value;
            value.flags = reader.readInt32(); if (count == 37) return value;
            value.defaultAutoArchiveDuration = reader.readNullableInt32(); if (count == 38) return value;
            value.defaultThreadRateLimitPerUser = reader.readNullableInt32(); if (count == 39) return value;
            value.messageCount = reader.readInt32(); if (count == 40) return value;
            value.ownerId = reader.readString(); if (count == 41) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ChannelView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ChannelView | null)[] | null {
        return reader.readArray(reader => ChannelView.deserializeCore(reader));
    }
}
