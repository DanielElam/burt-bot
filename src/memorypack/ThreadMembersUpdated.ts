import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class ThreadMembersUpdated implements IGatewayEvent {
    threadId: string | null;
    clanId: string | null;
    memberCount: number;
    addedMemberIds: (string | null)[] | null;
    removedMemberIds: (string | null)[] | null;

    constructor() {
        this.threadId = null;
        this.clanId = null;
        this.memberCount = 0;
        this.addedMemberIds = null;
        this.removedMemberIds = null;

    }

    static serialize(value: ThreadMembersUpdated | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ThreadMembersUpdated | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.threadId);
        writer.writeString(value.clanId);
        writer.writeInt32(value.memberCount);
        writer.writeArray(value.addedMemberIds, (writer, x) => writer.writeString(x));
        writer.writeArray(value.removedMemberIds, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (ThreadMembersUpdated | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ThreadMembersUpdated | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ThreadMembersUpdated.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ThreadMembersUpdated | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ThreadMembersUpdated | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ThreadMembersUpdated();
        if (count == 5) {
            value.threadId = reader.readString();
            value.clanId = reader.readString();
            value.memberCount = reader.readInt32();
            value.addedMemberIds = reader.readArray(reader => reader.readString());
            value.removedMemberIds = reader.readArray(reader => reader.readString());

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.threadId = reader.readString(); if (count == 1) return value;
            value.clanId = reader.readString(); if (count == 2) return value;
            value.memberCount = reader.readInt32(); if (count == 3) return value;
            value.addedMemberIds = reader.readArray(reader => reader.readString()); if (count == 4) return value;
            value.removedMemberIds = reader.readArray(reader => reader.readString()); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ThreadMembersUpdated | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ThreadMembersUpdated | null)[] | null {
        return reader.readArray(reader => ThreadMembersUpdated.deserializeCore(reader));
    }
}
