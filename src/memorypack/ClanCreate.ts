import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ChannelView } from "./ChannelView.js";
import { VoiceStateView } from "./VoiceStateView.js";
import { ClanMemberView } from "./ClanMemberView.js";
import { SoundboardSoundView } from "./SoundboardSoundView.js";

export class ClanCreate implements IGatewayEvent {
    clanId: string | null;
    channels: (ChannelView | null)[] | null;
    voiceStates: (VoiceStateView | null)[] | null;
    members: (ClanMemberView | null)[] | null;
    soundboardSounds: (SoundboardSoundView | null)[] | null;

    constructor() {
        this.clanId = null;
        this.channels = null;
        this.voiceStates = null;
        this.members = null;
        this.soundboardSounds = null;

    }

    static serialize(value: ClanCreate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanCreate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.clanId);
        writer.writeArray(value.channels, (writer, x) => ChannelView.serializeCore(writer, x));
        writer.writeArray(value.voiceStates, (writer, x) => VoiceStateView.serializeCore(writer, x));
        writer.writeArray(value.members, (writer, x) => ClanMemberView.serializeCore(writer, x));
        writer.writeArray(value.soundboardSounds, (writer, x) => SoundboardSoundView.serializeCore(writer, x));

    }

    static serializeArray(value: (ClanCreate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanCreate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanCreate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanCreate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanCreate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanCreate();
        if (count == 5) {
            value.clanId = reader.readString();
            value.channels = reader.readArray(reader => ChannelView.deserializeCore(reader));
            value.voiceStates = reader.readArray(reader => VoiceStateView.deserializeCore(reader));
            value.members = reader.readArray(reader => ClanMemberView.deserializeCore(reader));
            value.soundboardSounds = reader.readArray(reader => SoundboardSoundView.deserializeCore(reader));

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.channels = reader.readArray(reader => ChannelView.deserializeCore(reader)); if (count == 2) return value;
            value.voiceStates = reader.readArray(reader => VoiceStateView.deserializeCore(reader)); if (count == 3) return value;
            value.members = reader.readArray(reader => ClanMemberView.deserializeCore(reader)); if (count == 4) return value;
            value.soundboardSounds = reader.readArray(reader => SoundboardSoundView.deserializeCore(reader)); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanCreate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanCreate | null)[] | null {
        return reader.readArray(reader => ClanCreate.deserializeCore(reader));
    }
}
