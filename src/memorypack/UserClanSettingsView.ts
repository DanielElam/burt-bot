import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { UserClanSettingsFlags } from "./UserClanSettingsFlags.js";
import { MessageNotificationLevel } from "./MessageNotificationLevel.js";
import { HighlightLevel } from "./HighlightLevel.js";
import { ChannelOverrideView } from "./ChannelOverrideView.js";
import { MuteConfig } from "./MuteConfig.js";

export class UserClanSettingsView {
    version: number | null;
    clanId: string | null;
    channelOverrides: Map<string | null, ChannelOverrideView | null> | null;
    flags: number | null;
    hideMutedChannels: boolean | null;
    messageNotifications: number | null;
    mobilePush: boolean | null;
    muteScheduledEvents: boolean | null;
    muted: boolean | null;
    muteConfig: MuteConfig | null;
    notifyHighlights: number | null;
    suppressEveryone: number | null;
    suppressRoles: number | null;
    allowDirectMessages: boolean | null;
    allowMessageRequests: boolean | null;
    shareActivity: boolean | null;
    allowActivityJoining: boolean | null;

    constructor() {
        this.version = null;
        this.clanId = null;
        this.channelOverrides = null;
        this.flags = null;
        this.hideMutedChannels = null;
        this.messageNotifications = null;
        this.mobilePush = null;
        this.muteScheduledEvents = null;
        this.muted = null;
        this.muteConfig = null;
        this.notifyHighlights = null;
        this.suppressEveryone = null;
        this.suppressRoles = null;
        this.allowDirectMessages = null;
        this.allowMessageRequests = null;
        this.shareActivity = null;
        this.allowActivityJoining = null;

    }

    static serialize(value: UserClanSettingsView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UserClanSettingsView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(17);
        writer.writeNullableInt32(value.version);
        writer.writeString(value.clanId);
        writer.writeMap(value.channelOverrides, (writer, x) => writer.writeString(x), (writer, x) => ChannelOverrideView.serializeCore(writer, x));
        writer.writeNullableInt32(value.flags);
        writer.writeNullableBoolean(value.hideMutedChannels);
        writer.writeNullableInt32(value.messageNotifications);
        writer.writeNullableBoolean(value.mobilePush);
        writer.writeNullableBoolean(value.muteScheduledEvents);
        writer.writeNullableBoolean(value.muted);
        MuteConfig.serializeCore(writer, value.muteConfig);
        writer.writeNullableInt32(value.notifyHighlights);
        writer.writeNullableInt32(value.suppressEveryone);
        writer.writeNullableInt32(value.suppressRoles);
        writer.writeNullableBoolean(value.allowDirectMessages);
        writer.writeNullableBoolean(value.allowMessageRequests);
        writer.writeNullableBoolean(value.shareActivity);
        writer.writeNullableBoolean(value.allowActivityJoining);

    }

    static serializeArray(value: (UserClanSettingsView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UserClanSettingsView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UserClanSettingsView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UserClanSettingsView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UserClanSettingsView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UserClanSettingsView();
        if (count == 17) {
            value.version = reader.readNullableInt32();
            value.clanId = reader.readString();
            value.channelOverrides = reader.readMap(reader => reader.readString(), reader => ChannelOverrideView.deserializeCore(reader));
            value.flags = reader.readNullableInt32();
            value.hideMutedChannels = reader.readNullableBoolean();
            value.messageNotifications = reader.readNullableInt32();
            value.mobilePush = reader.readNullableBoolean();
            value.muteScheduledEvents = reader.readNullableBoolean();
            value.muted = reader.readNullableBoolean();
            value.muteConfig = MuteConfig.deserializeCore(reader);
            value.notifyHighlights = reader.readNullableInt32();
            value.suppressEveryone = reader.readNullableInt32();
            value.suppressRoles = reader.readNullableInt32();
            value.allowDirectMessages = reader.readNullableBoolean();
            value.allowMessageRequests = reader.readNullableBoolean();
            value.shareActivity = reader.readNullableBoolean();
            value.allowActivityJoining = reader.readNullableBoolean();

        }
        else if (count > 17) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.version = reader.readNullableInt32(); if (count == 1) return value;
            value.clanId = reader.readString(); if (count == 2) return value;
            value.channelOverrides = reader.readMap(reader => reader.readString(), reader => ChannelOverrideView.deserializeCore(reader)); if (count == 3) return value;
            value.flags = reader.readNullableInt32(); if (count == 4) return value;
            value.hideMutedChannels = reader.readNullableBoolean(); if (count == 5) return value;
            value.messageNotifications = reader.readNullableInt32(); if (count == 6) return value;
            value.mobilePush = reader.readNullableBoolean(); if (count == 7) return value;
            value.muteScheduledEvents = reader.readNullableBoolean(); if (count == 8) return value;
            value.muted = reader.readNullableBoolean(); if (count == 9) return value;
            value.muteConfig = MuteConfig.deserializeCore(reader); if (count == 10) return value;
            value.notifyHighlights = reader.readNullableInt32(); if (count == 11) return value;
            value.suppressEveryone = reader.readNullableInt32(); if (count == 12) return value;
            value.suppressRoles = reader.readNullableInt32(); if (count == 13) return value;
            value.allowDirectMessages = reader.readNullableBoolean(); if (count == 14) return value;
            value.allowMessageRequests = reader.readNullableBoolean(); if (count == 15) return value;
            value.shareActivity = reader.readNullableBoolean(); if (count == 16) return value;
            value.allowActivityJoining = reader.readNullableBoolean(); if (count == 17) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UserClanSettingsView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UserClanSettingsView | null)[] | null {
        return reader.readArray(reader => UserClanSettingsView.deserializeCore(reader));
    }
}
