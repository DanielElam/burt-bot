import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ClanMemberView } from "./ClanMemberView.js";

export class VoiceStateView {
    clanId: string | null;
    channelId: string | null;
    userId: string | null;
    member: ClanMemberView | null;
    sessionId: string | null;
    deaf: boolean;
    mute: boolean;
    selfDeaf: boolean;
    selfMute: boolean;
    selfStream: boolean | null;
    selfVideo: boolean;
    suppress: boolean;
    requestToSpeakAt: Date | null;
    userVolume: number | null;

    constructor() {
        this.clanId = null;
        this.channelId = null;
        this.userId = null;
        this.member = null;
        this.sessionId = null;
        this.deaf = false;
        this.mute = false;
        this.selfDeaf = false;
        this.selfMute = false;
        this.selfStream = null;
        this.selfVideo = false;
        this.suppress = false;
        this.requestToSpeakAt = null;
        this.userVolume = null;

    }

    static serialize(value: VoiceStateView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VoiceStateView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(14);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        writer.writeString(value.userId);
        ClanMemberView.serializeCore(writer, value.member);
        writer.writeString(value.sessionId);
        writer.writeBoolean(value.deaf);
        writer.writeBoolean(value.mute);
        writer.writeBoolean(value.selfDeaf);
        writer.writeBoolean(value.selfMute);
        writer.writeNullableBoolean(value.selfStream);
        writer.writeBoolean(value.selfVideo);
        writer.writeBoolean(value.suppress);
        writer.writeNullableDate(value.requestToSpeakAt);
        writer.writeNullableFloat32(value.userVolume);

    }

    static serializeArray(value: (VoiceStateView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VoiceStateView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VoiceStateView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VoiceStateView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VoiceStateView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VoiceStateView();
        if (count == 14) {
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.userId = reader.readString();
            value.member = ClanMemberView.deserializeCore(reader);
            value.sessionId = reader.readString();
            value.deaf = reader.readBoolean();
            value.mute = reader.readBoolean();
            value.selfDeaf = reader.readBoolean();
            value.selfMute = reader.readBoolean();
            value.selfStream = reader.readNullableBoolean();
            value.selfVideo = reader.readBoolean();
            value.suppress = reader.readBoolean();
            value.requestToSpeakAt = reader.readNullableDate();
            value.userVolume = reader.readNullableFloat32();

        }
        else if (count > 14) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;
            value.userId = reader.readString(); if (count == 3) return value;
            value.member = ClanMemberView.deserializeCore(reader); if (count == 4) return value;
            value.sessionId = reader.readString(); if (count == 5) return value;
            value.deaf = reader.readBoolean(); if (count == 6) return value;
            value.mute = reader.readBoolean(); if (count == 7) return value;
            value.selfDeaf = reader.readBoolean(); if (count == 8) return value;
            value.selfMute = reader.readBoolean(); if (count == 9) return value;
            value.selfStream = reader.readNullableBoolean(); if (count == 10) return value;
            value.selfVideo = reader.readBoolean(); if (count == 11) return value;
            value.suppress = reader.readBoolean(); if (count == 12) return value;
            value.requestToSpeakAt = reader.readNullableDate(); if (count == 13) return value;
            value.userVolume = reader.readNullableFloat32(); if (count == 14) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VoiceStateView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VoiceStateView | null)[] | null {
        return reader.readArray(reader => VoiceStateView.deserializeCore(reader));
    }
}
