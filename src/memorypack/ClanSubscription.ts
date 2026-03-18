import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { Range } from "./Range.js";

export class ClanSubscription {
    activities: boolean;
    threads: boolean;
    typing: boolean;
    presences: boolean;
    messages: boolean;
    channels: Map<string | null, Range | null> | null;

    constructor() {
        this.activities = false;
        this.threads = false;
        this.typing = false;
        this.presences = false;
        this.messages = false;
        this.channels = null;

    }

    static serialize(value: ClanSubscription | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanSubscription | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeBoolean(value.activities);
        writer.writeBoolean(value.threads);
        writer.writeBoolean(value.typing);
        writer.writeBoolean(value.presences);
        writer.writeBoolean(value.messages);
        writer.writeMap(value.channels, (writer, x) => writer.writeString(x), (writer, x) => Range.serializeCore(writer, x));

    }

    static serializeArray(value: (ClanSubscription | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanSubscription | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanSubscription.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanSubscription | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanSubscription | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanSubscription();
        if (count == 6) {
            value.activities = reader.readBoolean();
            value.threads = reader.readBoolean();
            value.typing = reader.readBoolean();
            value.presences = reader.readBoolean();
            value.messages = reader.readBoolean();
            value.channels = reader.readMap(reader => reader.readString(), reader => Range.deserializeCore(reader));

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.activities = reader.readBoolean(); if (count == 1) return value;
            value.threads = reader.readBoolean(); if (count == 2) return value;
            value.typing = reader.readBoolean(); if (count == 3) return value;
            value.presences = reader.readBoolean(); if (count == 4) return value;
            value.messages = reader.readBoolean(); if (count == 5) return value;
            value.channels = reader.readMap(reader => reader.readString(), reader => Range.deserializeCore(reader)); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanSubscription | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanSubscription | null)[] | null {
        return reader.readArray(reader => ClanSubscription.deserializeCore(reader));
    }
}
