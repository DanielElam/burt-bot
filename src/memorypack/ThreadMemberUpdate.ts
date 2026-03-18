import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class ThreadMemberUpdate implements IGatewayEvent {
    threadId: string | null;
    clanId: string | null;
    muted: boolean;

    constructor() {
        this.threadId = null;
        this.clanId = null;
        this.muted = false;

    }

    static serialize(value: ThreadMemberUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ThreadMemberUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.threadId);
        writer.writeString(value.clanId);
        writer.writeBoolean(value.muted);

    }

    static serializeArray(value: (ThreadMemberUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ThreadMemberUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ThreadMemberUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ThreadMemberUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ThreadMemberUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ThreadMemberUpdate();
        if (count == 3) {
            value.threadId = reader.readString();
            value.clanId = reader.readString();
            value.muted = reader.readBoolean();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.threadId = reader.readString(); if (count == 1) return value;
            value.clanId = reader.readString(); if (count == 2) return value;
            value.muted = reader.readBoolean(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ThreadMemberUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ThreadMemberUpdate | null)[] | null {
        return reader.readArray(reader => ThreadMemberUpdate.deserializeCore(reader));
    }
}
