import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PresenceStatus } from "./PresenceStatus.js";
import { Activity } from "./Activity.js";

export class Presence {
    activities: (Activity | null)[] | null;
    statusOverride: number | null;
    updatedAt: Date;
    mobile: boolean;

    constructor() {
        this.activities = null;
        this.statusOverride = null;
        this.updatedAt = new Date(0);
        this.mobile = false;

    }

    static serialize(value: Presence | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: Presence | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeArray(value.activities, (writer, x) => Activity.serializeCore(writer, x));
        writer.writeNullableInt32(value.statusOverride);
        writer.writeDate(value.updatedAt);
        writer.writeBoolean(value.mobile);

    }

    static serializeArray(value: (Presence | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (Presence | null)[] | null): void {
        writer.writeArray(value, (writer, x) => Presence.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): Presence | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): Presence | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new Presence();
        if (count == 4) {
            value.activities = reader.readArray(reader => Activity.deserializeCore(reader));
            value.statusOverride = reader.readNullableInt32();
            value.updatedAt = reader.readDate();
            value.mobile = reader.readBoolean();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.activities = reader.readArray(reader => Activity.deserializeCore(reader)); if (count == 1) return value;
            value.statusOverride = reader.readNullableInt32(); if (count == 2) return value;
            value.updatedAt = reader.readDate(); if (count == 3) return value;
            value.mobile = reader.readBoolean(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (Presence | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (Presence | null)[] | null {
        return reader.readArray(reader => Presence.deserializeCore(reader));
    }
}
