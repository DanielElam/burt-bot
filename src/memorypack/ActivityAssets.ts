import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ActivityAssets {
    largeImage: string | null;
    largeText: string | null;
    smallImage: string | null;
    smallText: string | null;

    constructor() {
        this.largeImage = null;
        this.largeText = null;
        this.smallImage = null;
        this.smallText = null;

    }

    static serialize(value: ActivityAssets | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ActivityAssets | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.largeImage);
        writer.writeString(value.largeText);
        writer.writeString(value.smallImage);
        writer.writeString(value.smallText);

    }

    static serializeArray(value: (ActivityAssets | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ActivityAssets | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ActivityAssets.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ActivityAssets | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ActivityAssets | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ActivityAssets();
        if (count == 4) {
            value.largeImage = reader.readString();
            value.largeText = reader.readString();
            value.smallImage = reader.readString();
            value.smallText = reader.readString();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.largeImage = reader.readString(); if (count == 1) return value;
            value.largeText = reader.readString(); if (count == 2) return value;
            value.smallImage = reader.readString(); if (count == 3) return value;
            value.smallText = reader.readString(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ActivityAssets | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ActivityAssets | null)[] | null {
        return reader.readArray(reader => ActivityAssets.deserializeCore(reader));
    }
}
