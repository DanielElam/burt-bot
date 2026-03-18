import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ClanEventExceptionView {
    eventId: string | null;
    eventExceptionId: string | null;
    isCancelled: boolean;
    scheduledStartAt: Date | null;
    scheduledEndAt: Date | null;

    constructor() {
        this.eventId = null;
        this.eventExceptionId = null;
        this.isCancelled = false;
        this.scheduledStartAt = null;
        this.scheduledEndAt = null;

    }

    static serialize(value: ClanEventExceptionView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanEventExceptionView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.eventId);
        writer.writeString(value.eventExceptionId);
        writer.writeBoolean(value.isCancelled);
        writer.writeNullableDate(value.scheduledStartAt);
        writer.writeNullableDate(value.scheduledEndAt);

    }

    static serializeArray(value: (ClanEventExceptionView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanEventExceptionView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanEventExceptionView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanEventExceptionView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanEventExceptionView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanEventExceptionView();
        if (count == 5) {
            value.eventId = reader.readString();
            value.eventExceptionId = reader.readString();
            value.isCancelled = reader.readBoolean();
            value.scheduledStartAt = reader.readNullableDate();
            value.scheduledEndAt = reader.readNullableDate();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.eventId = reader.readString(); if (count == 1) return value;
            value.eventExceptionId = reader.readString(); if (count == 2) return value;
            value.isCancelled = reader.readBoolean(); if (count == 3) return value;
            value.scheduledStartAt = reader.readNullableDate(); if (count == 4) return value;
            value.scheduledEndAt = reader.readNullableDate(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanEventExceptionView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanEventExceptionView | null)[] | null {
        return reader.readArray(reader => ClanEventExceptionView.deserializeCore(reader));
    }
}
