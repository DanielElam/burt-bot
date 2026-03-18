import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PlaceVersionStatus } from "./PlaceVersionStatus.js";

export class PlaceVersionView {
    version: number;
    changelog: string | null;
    status: PlaceVersionStatus;
    sizeBytes: bigint;
    createdAt: Date;
    publishedAt: Date | null;

    constructor() {
        this.version = 0;
        this.changelog = null;
        this.status = 0;
        this.sizeBytes = 0n;
        this.createdAt = new Date(0);
        this.publishedAt = null;

    }

    static serialize(value: PlaceVersionView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PlaceVersionView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeInt32(value.version);
        writer.writeString(value.changelog);
        writer.writeInt32(value.status);
        writer.writeInt64(value.sizeBytes);
        writer.writeDate(value.createdAt);
        writer.writeNullableDate(value.publishedAt);

    }

    static serializeArray(value: (PlaceVersionView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PlaceVersionView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PlaceVersionView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PlaceVersionView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PlaceVersionView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PlaceVersionView();
        if (count == 6) {
            value.version = reader.readInt32();
            value.changelog = reader.readString();
            value.status = reader.readInt32();
            value.sizeBytes = reader.readInt64();
            value.createdAt = reader.readDate();
            value.publishedAt = reader.readNullableDate();

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.version = reader.readInt32(); if (count == 1) return value;
            value.changelog = reader.readString(); if (count == 2) return value;
            value.status = reader.readInt32(); if (count == 3) return value;
            value.sizeBytes = reader.readInt64(); if (count == 4) return value;
            value.createdAt = reader.readDate(); if (count == 5) return value;
            value.publishedAt = reader.readNullableDate(); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PlaceVersionView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PlaceVersionView | null)[] | null {
        return reader.readArray(reader => PlaceVersionView.deserializeCore(reader));
    }
}
