import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class ThreadDeleted implements IGatewayEvent {
    channelId: string | null;
    parentChannelId: string | null;
    clanId: string | null;

    constructor() {
        this.channelId = null;
        this.parentChannelId = null;
        this.clanId = null;

    }

    static serialize(value: ThreadDeleted | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ThreadDeleted | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.channelId);
        writer.writeString(value.parentChannelId);
        writer.writeString(value.clanId);

    }

    static serializeArray(value: (ThreadDeleted | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ThreadDeleted | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ThreadDeleted.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ThreadDeleted | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ThreadDeleted | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ThreadDeleted();
        if (count == 3) {
            value.channelId = reader.readString();
            value.parentChannelId = reader.readString();
            value.clanId = reader.readString();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.parentChannelId = reader.readString(); if (count == 2) return value;
            value.clanId = reader.readString(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ThreadDeleted | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ThreadDeleted | null)[] | null {
        return reader.readArray(reader => ThreadDeleted.deserializeCore(reader));
    }
}
