import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class PlaceBanView {
    userId: string | null;
    reason: string | null;
    createdAt: Date;
    expiresAt: Date | null;

    constructor() {
        this.userId = null;
        this.reason = null;
        this.createdAt = new Date(0);
        this.expiresAt = null;

    }

    static serialize(value: PlaceBanView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PlaceBanView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.userId);
        writer.writeString(value.reason);
        writer.writeDate(value.createdAt);
        writer.writeNullableDate(value.expiresAt);

    }

    static serializeArray(value: (PlaceBanView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PlaceBanView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PlaceBanView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PlaceBanView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PlaceBanView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PlaceBanView();
        if (count == 4) {
            value.userId = reader.readString();
            value.reason = reader.readString();
            value.createdAt = reader.readDate();
            value.expiresAt = reader.readNullableDate();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.userId = reader.readString(); if (count == 1) return value;
            value.reason = reader.readString(); if (count == 2) return value;
            value.createdAt = reader.readDate(); if (count == 3) return value;
            value.expiresAt = reader.readNullableDate(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PlaceBanView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PlaceBanView | null)[] | null {
        return reader.readArray(reader => PlaceBanView.deserializeCore(reader));
    }
}
