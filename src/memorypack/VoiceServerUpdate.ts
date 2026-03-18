import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VoiceServerUpdate implements IGatewayEvent {
    clanId: string | null;
    channelId: string | null;
    endpoint: string | null;
    token: string | null;
    disconnectReason: string | null;
    requestId: string | null;

    constructor() {
        this.clanId = null;
        this.channelId = null;
        this.endpoint = null;
        this.token = null;
        this.disconnectReason = null;
        this.requestId = null;

    }

    static serialize(value: VoiceServerUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VoiceServerUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        writer.writeString(value.endpoint);
        writer.writeString(value.token);
        writer.writeString(value.disconnectReason);
        writer.writeString(value.requestId);

    }

    static serializeArray(value: (VoiceServerUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VoiceServerUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VoiceServerUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VoiceServerUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VoiceServerUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VoiceServerUpdate();
        if (count == 6) {
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.endpoint = reader.readString();
            value.token = reader.readString();
            value.disconnectReason = reader.readString();
            value.requestId = reader.readString();

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;
            value.endpoint = reader.readString(); if (count == 3) return value;
            value.token = reader.readString(); if (count == 4) return value;
            value.disconnectReason = reader.readString(); if (count == 5) return value;
            value.requestId = reader.readString(); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VoiceServerUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VoiceServerUpdate | null)[] | null {
        return reader.readArray(reader => VoiceServerUpdate.deserializeCore(reader));
    }
}
