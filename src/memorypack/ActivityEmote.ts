import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ActivityEmote {
    emoteId: string | null;
    name: string | null;
    animated: boolean | null;

    constructor() {
        this.emoteId = null;
        this.name = null;
        this.animated = null;

    }

    static serialize(value: ActivityEmote | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ActivityEmote | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.emoteId);
        writer.writeString(value.name);
        writer.writeNullableBoolean(value.animated);

    }

    static serializeArray(value: (ActivityEmote | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ActivityEmote | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ActivityEmote.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ActivityEmote | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ActivityEmote | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ActivityEmote();
        if (count == 3) {
            value.emoteId = reader.readString();
            value.name = reader.readString();
            value.animated = reader.readNullableBoolean();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.emoteId = reader.readString(); if (count == 1) return value;
            value.name = reader.readString(); if (count == 2) return value;
            value.animated = reader.readNullableBoolean(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ActivityEmote | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ActivityEmote | null)[] | null {
        return reader.readArray(reader => ActivityEmote.deserializeCore(reader));
    }
}
