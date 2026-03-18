import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class ChannelDeleted implements IGatewayEvent {
    channelId: string | null;
    clanId: string | null;

    constructor() {
        this.channelId = null;
        this.clanId = null;

    }

    static serialize(value: ChannelDeleted | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ChannelDeleted | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.channelId);
        writer.writeString(value.clanId);

    }

    static serializeArray(value: (ChannelDeleted | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ChannelDeleted | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ChannelDeleted.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ChannelDeleted | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ChannelDeleted | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ChannelDeleted();
        if (count == 2) {
            value.channelId = reader.readString();
            value.clanId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.clanId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ChannelDeleted | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ChannelDeleted | null)[] | null {
        return reader.readArray(reader => ChannelDeleted.deserializeCore(reader));
    }
}
