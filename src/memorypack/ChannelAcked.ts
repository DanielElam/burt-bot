import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class ChannelAcked implements IGatewayEvent {
    channelId: string | null;
    lastMessageId: string | null;

    constructor() {
        this.channelId = null;
        this.lastMessageId = null;

    }

    static serialize(value: ChannelAcked | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ChannelAcked | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.channelId);
        writer.writeString(value.lastMessageId);

    }

    static serializeArray(value: (ChannelAcked | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ChannelAcked | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ChannelAcked.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ChannelAcked | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ChannelAcked | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ChannelAcked();
        if (count == 2) {
            value.channelId = reader.readString();
            value.lastMessageId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.lastMessageId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ChannelAcked | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ChannelAcked | null)[] | null {
        return reader.readArray(reader => ChannelAcked.deserializeCore(reader));
    }
}
