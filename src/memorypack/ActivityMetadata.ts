import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ActivityMetadata {
    buttonUrls: (string | null)[] | null;
    artistIds: (string | null)[] | null;
    albumIds: string | null;
    contextUri: string | null;
    type: string | null;

    constructor() {
        this.buttonUrls = null;
        this.artistIds = null;
        this.albumIds = null;
        this.contextUri = null;
        this.type = null;

    }

    static serialize(value: ActivityMetadata | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ActivityMetadata | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeArray(value.buttonUrls, (writer, x) => writer.writeString(x));
        writer.writeArray(value.artistIds, (writer, x) => writer.writeString(x));
        writer.writeString(value.albumIds);
        writer.writeString(value.contextUri);
        writer.writeString(value.type);

    }

    static serializeArray(value: (ActivityMetadata | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ActivityMetadata | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ActivityMetadata.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ActivityMetadata | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ActivityMetadata | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ActivityMetadata();
        if (count == 5) {
            value.buttonUrls = reader.readArray(reader => reader.readString());
            value.artistIds = reader.readArray(reader => reader.readString());
            value.albumIds = reader.readString();
            value.contextUri = reader.readString();
            value.type = reader.readString();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.buttonUrls = reader.readArray(reader => reader.readString()); if (count == 1) return value;
            value.artistIds = reader.readArray(reader => reader.readString()); if (count == 2) return value;
            value.albumIds = reader.readString(); if (count == 3) return value;
            value.contextUri = reader.readString(); if (count == 4) return value;
            value.type = reader.readString(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ActivityMetadata | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ActivityMetadata | null)[] | null {
        return reader.readArray(reader => ActivityMetadata.deserializeCore(reader));
    }
}
