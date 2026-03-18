import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class ServerMuteMember implements IGatewayEvent {
    targetUserId: string | null;
    clanId: string | null;
    channelId: string | null;
    muted: boolean;

    constructor() {
        this.targetUserId = null;
        this.clanId = null;
        this.channelId = null;
        this.muted = false;

    }

    static serialize(value: ServerMuteMember | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ServerMuteMember | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.targetUserId);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        writer.writeBoolean(value.muted);

    }

    static serializeArray(value: (ServerMuteMember | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ServerMuteMember | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ServerMuteMember.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ServerMuteMember | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ServerMuteMember | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ServerMuteMember();
        if (count == 4) {
            value.targetUserId = reader.readString();
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.muted = reader.readBoolean();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.targetUserId = reader.readString(); if (count == 1) return value;
            value.clanId = reader.readString(); if (count == 2) return value;
            value.channelId = reader.readString(); if (count == 3) return value;
            value.muted = reader.readBoolean(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ServerMuteMember | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ServerMuteMember | null)[] | null {
        return reader.readArray(reader => ServerMuteMember.deserializeCore(reader));
    }
}
