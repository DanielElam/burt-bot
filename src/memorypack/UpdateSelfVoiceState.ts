import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class UpdateSelfVoiceState implements IGatewayEvent {
    clanId: string | null;
    channelId: string | null;
    selfMute: boolean;
    selfDeaf: boolean;
    selfVideo: boolean;

    constructor() {
        this.clanId = null;
        this.channelId = null;
        this.selfMute = false;
        this.selfDeaf = false;
        this.selfVideo = false;

    }

    static serialize(value: UpdateSelfVoiceState | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UpdateSelfVoiceState | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        writer.writeBoolean(value.selfMute);
        writer.writeBoolean(value.selfDeaf);
        writer.writeBoolean(value.selfVideo);

    }

    static serializeArray(value: (UpdateSelfVoiceState | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UpdateSelfVoiceState | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UpdateSelfVoiceState.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UpdateSelfVoiceState | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UpdateSelfVoiceState | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UpdateSelfVoiceState();
        if (count == 5) {
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.selfMute = reader.readBoolean();
            value.selfDeaf = reader.readBoolean();
            value.selfVideo = reader.readBoolean();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;
            value.selfMute = reader.readBoolean(); if (count == 3) return value;
            value.selfDeaf = reader.readBoolean(); if (count == 4) return value;
            value.selfVideo = reader.readBoolean(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UpdateSelfVoiceState | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UpdateSelfVoiceState | null)[] | null {
        return reader.readArray(reader => UpdateSelfVoiceState.deserializeCore(reader));
    }
}
