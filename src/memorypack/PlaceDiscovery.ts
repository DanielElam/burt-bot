import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PlaceDiscoveryStatus } from "./PlaceDiscoveryStatus.js";

export class PlaceDiscovery {
    placeId: string | null;
    status: PlaceDiscoveryStatus;
    submittedAt: Date | null;
    adminId: string | null;
    actionedAt: Date | null;
    version: number | null;
    submittedByUserId: string | null;

    constructor() {
        this.placeId = null;
        this.status = 0;
        this.submittedAt = null;
        this.adminId = null;
        this.actionedAt = null;
        this.version = null;
        this.submittedByUserId = null;

    }

    static serialize(value: PlaceDiscovery | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PlaceDiscovery | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(7);
        writer.writeString(value.placeId);
        writer.writeInt32(value.status);
        writer.writeNullableDate(value.submittedAt);
        writer.writeString(value.adminId);
        writer.writeNullableDate(value.actionedAt);
        writer.writeNullableInt32(value.version);
        writer.writeString(value.submittedByUserId);

    }

    static serializeArray(value: (PlaceDiscovery | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PlaceDiscovery | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PlaceDiscovery.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PlaceDiscovery | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PlaceDiscovery | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PlaceDiscovery();
        if (count == 7) {
            value.placeId = reader.readString();
            value.status = reader.readInt32();
            value.submittedAt = reader.readNullableDate();
            value.adminId = reader.readString();
            value.actionedAt = reader.readNullableDate();
            value.version = reader.readNullableInt32();
            value.submittedByUserId = reader.readString();

        }
        else if (count > 7) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.placeId = reader.readString(); if (count == 1) return value;
            value.status = reader.readInt32(); if (count == 2) return value;
            value.submittedAt = reader.readNullableDate(); if (count == 3) return value;
            value.adminId = reader.readString(); if (count == 4) return value;
            value.actionedAt = reader.readNullableDate(); if (count == 5) return value;
            value.version = reader.readNullableInt32(); if (count == 6) return value;
            value.submittedByUserId = reader.readString(); if (count == 7) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PlaceDiscovery | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PlaceDiscovery | null)[] | null {
        return reader.readArray(reader => PlaceDiscovery.deserializeCore(reader));
    }
}
