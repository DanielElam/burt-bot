import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { Presence } from "./Presence.js";

export class UpdatePresence implements IGatewayEvent {
    userId: string | null;
    presence: Presence | null;

    constructor() {
        this.userId = null;
        this.presence = null;

    }

    static serialize(value: UpdatePresence | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UpdatePresence | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.userId);
        Presence.serializeCore(writer, value.presence);

    }

    static serializeArray(value: (UpdatePresence | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UpdatePresence | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UpdatePresence.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UpdatePresence | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UpdatePresence | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UpdatePresence();
        if (count == 2) {
            value.userId = reader.readString();
            value.presence = Presence.deserializeCore(reader);

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.userId = reader.readString(); if (count == 1) return value;
            value.presence = Presence.deserializeCore(reader); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UpdatePresence | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UpdatePresence | null)[] | null {
        return reader.readArray(reader => UpdatePresence.deserializeCore(reader));
    }
}
