import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class IgnoreUser implements IGatewayEvent {
    targetUserId: string | null;

    constructor() {
        this.targetUserId = null;

    }

    static serialize(value: IgnoreUser | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: IgnoreUser | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeString(value.targetUserId);

    }

    static serializeArray(value: (IgnoreUser | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (IgnoreUser | null)[] | null): void {
        writer.writeArray(value, (writer, x) => IgnoreUser.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): IgnoreUser | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): IgnoreUser | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new IgnoreUser();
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

    static deserializeArray(buffer: ArrayBuffer): (IgnoreUser | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (IgnoreUser | null)[] | null {
        return reader.readArray(reader => IgnoreUser.deserializeCore(reader));
    }
}
