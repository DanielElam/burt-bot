import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class UnfollowUser implements IGatewayEvent {
    targetUserId: string | null;

    constructor() {
        this.targetUserId = null;

    }

    static serialize(value: UnfollowUser | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UnfollowUser | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeString(value.targetUserId);

    }

    static serializeArray(value: (UnfollowUser | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UnfollowUser | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UnfollowUser.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UnfollowUser | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UnfollowUser | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UnfollowUser();
        if (count == 1) {
            value.targetUserId = reader.readString();

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.targetUserId = reader.readString(); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UnfollowUser | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UnfollowUser | null)[] | null {
        return reader.readArray(reader => UnfollowUser.deserializeCore(reader));
    }
}
