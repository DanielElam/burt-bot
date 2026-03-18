import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ChannelView } from "./ChannelView.js";

export class ThreadListSync implements IGatewayEvent {
    parentChannelId: string | null;
    clanId: string | null;
    threads: (ChannelView | null)[] | null;

    constructor() {
        this.parentChannelId = null;
        this.clanId = null;
        this.threads = null;

    }

    static serialize(value: ThreadListSync | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ThreadListSync | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.parentChannelId);
        writer.writeString(value.clanId);
        writer.writeArray(value.threads, (writer, x) => ChannelView.serializeCore(writer, x));

    }

    static serializeArray(value: (ThreadListSync | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ThreadListSync | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ThreadListSync.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ThreadListSync | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ThreadListSync | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ThreadListSync();
        if (count == 3) {
            value.parentChannelId = reader.readString();
            value.clanId = reader.readString();
            value.threads = reader.readArray(reader => ChannelView.deserializeCore(reader));

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.parentChannelId = reader.readString(); if (count == 1) return value;
            value.clanId = reader.readString(); if (count == 2) return value;
            value.threads = reader.readArray(reader => ChannelView.deserializeCore(reader)); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ThreadListSync | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ThreadListSync | null)[] | null {
        return reader.readArray(reader => ThreadListSync.deserializeCore(reader));
    }
}
