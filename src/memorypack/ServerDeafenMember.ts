import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class ServerDeafenMember implements IGatewayEvent {
    targetUserId: string | null;
    clanId: string | null;
    channelId: string | null;
    deafened: boolean;

    constructor() {
        this.targetUserId = null;
        this.clanId = null;
        this.channelId = null;
        this.deafened = false;

    }

    static serialize(value: ServerDeafenMember | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ServerDeafenMember | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.targetUserId);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        writer.writeBoolean(value.deafened);

    }

    static serializeArray(value: (ServerDeafenMember | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ServerDeafenMember | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ServerDeafenMember.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ServerDeafenMember | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ServerDeafenMember | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ServerDeafenMember();
        if (count == 4) {
            value.targetUserId = reader.readString();
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.deafened = reader.readBoolean();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.targetUserId = reader.readString(); if (count == 1) return value;
            value.clanId = reader.readString(); if (count == 2) return value;
            value.channelId = reader.readString(); if (count == 3) return value;
            value.deafened = reader.readBoolean(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ServerDeafenMember | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ServerDeafenMember | null)[] | null {
        return reader.readArray(reader => ServerDeafenMember.deserializeCore(reader));
    }
}
