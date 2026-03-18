import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class PresenceUpdate implements IGatewayEvent {
    userId: string | null;
    onlineStatus: string | null;
    mobile: boolean;

    constructor() {
        this.userId = null;
        this.onlineStatus = null;
        this.mobile = false;

    }

    static serialize(value: PresenceUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PresenceUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.userId);
        writer.writeString(value.onlineStatus);
        writer.writeBoolean(value.mobile);

    }

    static serializeArray(value: (PresenceUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PresenceUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PresenceUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PresenceUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PresenceUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PresenceUpdate();
        if (count == 3) {
            value.userId = reader.readString();
            value.onlineStatus = reader.readString();
            value.mobile = reader.readBoolean();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.userId = reader.readString(); if (count == 1) return value;
            value.onlineStatus = reader.readString(); if (count == 2) return value;
            value.mobile = reader.readBoolean(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PresenceUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PresenceUpdate | null)[] | null {
        return reader.readArray(reader => PresenceUpdate.deserializeCore(reader));
    }
}
