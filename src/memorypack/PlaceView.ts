import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ContentRating } from "./ContentRating.js";
import { ItemVisibility } from "./ItemVisibility.js";
import { PlaceVoiceChatMode } from "./PlaceVoiceChatMode.js";
import { CreatorView } from "./CreatorView.js";
import { PlaceViewPlayableDevicesView } from "./PlaceViewPlayableDevicesView.js";
import { AssetView } from "./AssetView.js";
import { ServerMetrics } from "./ServerMetrics.js";
import { PlaceDiscovery } from "./PlaceDiscovery.js";
import { PlaceVersionView } from "./PlaceVersionView.js";
import { ClanView } from "./ClanView.js";
import { TeamCreateSessionView } from "./TeamCreateSessionView.js";

export class PlaceView {
    placeId: string | null;
    name: string | null;
    description: string | null;
    tagline: string | null;
    tags: (string | null)[] | null;
    owner: CreatorView | null;
    playableDevices: PlaceViewPlayableDevicesView | null;
    contentRating: ContentRating;
    visibility: ItemVisibility;
    iconAsset: AssetView | null;
    serverMetrics: ServerMetrics | null;
    discovery: PlaceDiscovery | null;
    latestVersion: PlaceVersionView | null;
    bannerAsset: AssetView | null;
    voiceChatMode: PlaceVoiceChatMode;
    defaultRegion: string | null;
    autoShutdownTimeoutSeconds: number;
    chatEnabled: boolean;
    maxChatMessageLength: number;
    activeVersion: number | null;
    totalVisits: bigint;
    activePlayerCount: number;
    maxPlayers: number;
    allowComments: boolean;
    announcementChannelId: string | null;
    accessCodeSet: boolean;
    linkedClanId: string | null;
    linkedClan: ClanView | null;
    teamCreateSession: TeamCreateSessionView | null;
    clanCollaboratorRoleIds: (string | null)[] | null;
    clanJoinableRoleIds: (string | null)[] | null;

    constructor() {
        this.placeId = null;
        this.name = null;
        this.description = null;
        this.tagline = null;
        this.tags = null;
        this.owner = null;
        this.playableDevices = null;
        this.contentRating = 0;
        this.visibility = 0;
        this.iconAsset = null;
        this.serverMetrics = null;
        this.discovery = null;
        this.latestVersion = null;
        this.bannerAsset = null;
        this.voiceChatMode = 0;
        this.defaultRegion = null;
        this.autoShutdownTimeoutSeconds = 0;
        this.chatEnabled = false;
        this.maxChatMessageLength = 0;
        this.activeVersion = null;
        this.totalVisits = 0n;
        this.activePlayerCount = 0;
        this.maxPlayers = 0;
        this.allowComments = false;
        this.announcementChannelId = null;
        this.accessCodeSet = false;
        this.linkedClanId = null;
        this.linkedClan = null;
        this.teamCreateSession = null;
        this.clanCollaboratorRoleIds = null;
        this.clanJoinableRoleIds = null;

    }

    static serialize(value: PlaceView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PlaceView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(31);
        writer.writeString(value.placeId);
        writer.writeString(value.name);
        writer.writeString(value.description);
        writer.writeString(value.tagline);
        writer.writeArray(value.tags, (writer, x) => writer.writeString(x));
        CreatorView.serializeCore(writer, value.owner);
        PlaceViewPlayableDevicesView.serializeCore(writer, value.playableDevices);
        writer.writeInt32(value.contentRating);
        writer.writeInt32(value.visibility);
        AssetView.serializeCore(writer, value.iconAsset);
        ServerMetrics.serializeCore(writer, value.serverMetrics);
        PlaceDiscovery.serializeCore(writer, value.discovery);
        PlaceVersionView.serializeCore(writer, value.latestVersion);
        AssetView.serializeCore(writer, value.bannerAsset);
        writer.writeInt32(value.voiceChatMode);
        writer.writeString(value.defaultRegion);
        writer.writeInt32(value.autoShutdownTimeoutSeconds);
        writer.writeBoolean(value.chatEnabled);
        writer.writeInt32(value.maxChatMessageLength);
        writer.writeNullableInt32(value.activeVersion);
        writer.writeInt64(value.totalVisits);
        writer.writeInt32(value.activePlayerCount);
        writer.writeInt32(value.maxPlayers);
        writer.writeBoolean(value.allowComments);
        writer.writeString(value.announcementChannelId);
        writer.writeBoolean(value.accessCodeSet);
        writer.writeString(value.linkedClanId);
        ClanView.serializeCore(writer, value.linkedClan);
        TeamCreateSessionView.serializeCore(writer, value.teamCreateSession);
        writer.writeArray(value.clanCollaboratorRoleIds, (writer, x) => writer.writeString(x));
        writer.writeArray(value.clanJoinableRoleIds, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (PlaceView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PlaceView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PlaceView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PlaceView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PlaceView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PlaceView();
        if (count == 31) {
            value.placeId = reader.readString();
            value.name = reader.readString();
            value.description = reader.readString();
            value.tagline = reader.readString();
            value.tags = reader.readArray(reader => reader.readString());
            value.owner = CreatorView.deserializeCore(reader);
            value.playableDevices = PlaceViewPlayableDevicesView.deserializeCore(reader);
            value.contentRating = reader.readInt32();
            value.visibility = reader.readInt32();
            value.iconAsset = AssetView.deserializeCore(reader);
            value.serverMetrics = ServerMetrics.deserializeCore(reader);
            value.discovery = PlaceDiscovery.deserializeCore(reader);
            value.latestVersion = PlaceVersionView.deserializeCore(reader);
            value.bannerAsset = AssetView.deserializeCore(reader);
            value.voiceChatMode = reader.readInt32();
            value.defaultRegion = reader.readString();
            value.autoShutdownTimeoutSeconds = reader.readInt32();
            value.chatEnabled = reader.readBoolean();
            value.maxChatMessageLength = reader.readInt32();
            value.activeVersion = reader.readNullableInt32();
            value.totalVisits = reader.readInt64();
            value.activePlayerCount = reader.readInt32();
            value.maxPlayers = reader.readInt32();
            value.allowComments = reader.readBoolean();
            value.announcementChannelId = reader.readString();
            value.accessCodeSet = reader.readBoolean();
            value.linkedClanId = reader.readString();
            value.linkedClan = ClanView.deserializeCore(reader);
            value.teamCreateSession = TeamCreateSessionView.deserializeCore(reader);
            value.clanCollaboratorRoleIds = reader.readArray(reader => reader.readString());
            value.clanJoinableRoleIds = reader.readArray(reader => reader.readString());

        }
        else if (count > 31) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.placeId = reader.readString(); if (count == 1) return value;
            value.name = reader.readString(); if (count == 2) return value;
            value.description = reader.readString(); if (count == 3) return value;
            value.tagline = reader.readString(); if (count == 4) return value;
            value.tags = reader.readArray(reader => reader.readString()); if (count == 5) return value;
            value.owner = CreatorView.deserializeCore(reader); if (count == 6) return value;
            value.playableDevices = PlaceViewPlayableDevicesView.deserializeCore(reader); if (count == 7) return value;
            value.contentRating = reader.readInt32(); if (count == 8) return value;
            value.visibility = reader.readInt32(); if (count == 9) return value;
            value.iconAsset = AssetView.deserializeCore(reader); if (count == 10) return value;
            value.serverMetrics = ServerMetrics.deserializeCore(reader); if (count == 11) return value;
            value.discovery = PlaceDiscovery.deserializeCore(reader); if (count == 12) return value;
            value.latestVersion = PlaceVersionView.deserializeCore(reader); if (count == 13) return value;
            value.bannerAsset = AssetView.deserializeCore(reader); if (count == 14) return value;
            value.voiceChatMode = reader.readInt32(); if (count == 15) return value;
            value.defaultRegion = reader.readString(); if (count == 16) return value;
            value.autoShutdownTimeoutSeconds = reader.readInt32(); if (count == 17) return value;
            value.chatEnabled = reader.readBoolean(); if (count == 18) return value;
            value.maxChatMessageLength = reader.readInt32(); if (count == 19) return value;
            value.activeVersion = reader.readNullableInt32(); if (count == 20) return value;
            value.totalVisits = reader.readInt64(); if (count == 21) return value;
            value.activePlayerCount = reader.readInt32(); if (count == 22) return value;
            value.maxPlayers = reader.readInt32(); if (count == 23) return value;
            value.allowComments = reader.readBoolean(); if (count == 24) return value;
            value.announcementChannelId = reader.readString(); if (count == 25) return value;
            value.accessCodeSet = reader.readBoolean(); if (count == 26) return value;
            value.linkedClanId = reader.readString(); if (count == 27) return value;
            value.linkedClan = ClanView.deserializeCore(reader); if (count == 28) return value;
            value.teamCreateSession = TeamCreateSessionView.deserializeCore(reader); if (count == 29) return value;
            value.clanCollaboratorRoleIds = reader.readArray(reader => reader.readString()); if (count == 30) return value;
            value.clanJoinableRoleIds = reader.readArray(reader => reader.readString()); if (count == 31) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PlaceView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PlaceView | null)[] | null {
        return reader.readArray(reader => PlaceView.deserializeCore(reader));
    }
}
