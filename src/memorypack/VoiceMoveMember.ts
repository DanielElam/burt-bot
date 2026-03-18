import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VoiceMoveMember implements IGatewayEvent {
    targetUserId: string | null;
    clanId: string | null;
    channelId: string | null;
    toChannelId: string | null;

    constructor() {
        this.targetUserId = null;
        this.clanId = null;
        this.channelId = null;
        this.toChannelId = null;

    }

    static serialize(value: VoiceMoveMember | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VoiceMoveMember | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.targetUserId);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        writer.writeString(value.toChannelId);

    }

    static serializeArray(value: (VoiceMoveMember | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VoiceMoveMember | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VoiceMoveMember.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VoiceMoveMember | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VoiceMoveMember | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VoiceMoveMember();
        if (count == 4) {
            value.targetUserId = reader.readString();
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.toChannelId = reader.readString();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.targetUserId = reader.readString(); if (count == 1) return value;
            value.clanId = reader.readString(); if (count == 2) return value;
            value.channelId = reader.readString(); if (count == 3) return value;
            value.toChannelId = reader.readString(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VoiceMoveMember | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VoiceMoveMember | null)[] | null {
        return reader.readArray(reader => VoiceMoveMember.deserializeCore(reader));
    }
}
