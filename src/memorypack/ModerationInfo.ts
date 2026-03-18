import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ModerationInfo {
    pendingAi: boolean;
    pendingLive: boolean;
    passedAi: boolean;
    passedLive: boolean;
    dateModerated: Date;
    details: Map<string | null, string | null> | null;

    constructor() {
        this.pendingAi = false;
        this.pendingLive = false;
        this.passedAi = false;
        this.passedLive = false;
        this.dateModerated = new Date(0);
        this.details = null;

    }

    static serialize(value: ModerationInfo | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ModerationInfo | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeBoolean(value.pendingAi);
        writer.writeBoolean(value.pendingLive);
        writer.writeBoolean(value.passedAi);
        writer.writeBoolean(value.passedLive);
        writer.writeDate(value.dateModerated);
        writer.writeMap(value.details, (writer, x) => writer.writeString(x), (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (ModerationInfo | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ModerationInfo | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ModerationInfo.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ModerationInfo | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ModerationInfo | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ModerationInfo();
        if (count == 6) {
            value.pendingAi = reader.readBoolean();
            value.pendingLive = reader.readBoolean();
            value.passedAi = reader.readBoolean();
            value.passedLive = reader.readBoolean();
            value.dateModerated = reader.readDate();
            value.details = reader.readMap(reader => reader.readString(), reader => reader.readString());

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.pendingAi = reader.readBoolean(); if (count == 1) return value;
            value.pendingLive = reader.readBoolean(); if (count == 2) return value;
            value.passedAi = reader.readBoolean(); if (count == 3) return value;
            value.passedLive = reader.readBoolean(); if (count == 4) return value;
            value.dateModerated = reader.readDate(); if (count == 5) return value;
            value.details = reader.readMap(reader => reader.readString(), reader => reader.readString()); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ModerationInfo | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ModerationInfo | null)[] | null {
        return reader.readArray(reader => ModerationInfo.deserializeCore(reader));
    }
}
