import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class RecurrenceRuleView {
    startAt: Date;
    endAt: Date;
    frequency: number;
    interval: number;
    byWeekDays: number[] | null;

    constructor() {
        this.startAt = new Date(0);
        this.endAt = new Date(0);
        this.frequency = 0;
        this.interval = 0;
        this.byWeekDays = null;

    }

    static serialize(value: RecurrenceRuleView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: RecurrenceRuleView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeDate(value.startAt);
        writer.writeDate(value.endAt);
        writer.writeInt32(value.frequency);
        writer.writeInt32(value.interval);
        writer.writeArray(value.byWeekDays, (writer, x) => writer.writeInt32(x));

    }

    static serializeArray(value: (RecurrenceRuleView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (RecurrenceRuleView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => RecurrenceRuleView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): RecurrenceRuleView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): RecurrenceRuleView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new RecurrenceRuleView();
        if (count == 5) {
            value.startAt = reader.readDate();
            value.endAt = reader.readDate();
            value.frequency = reader.readInt32();
            value.interval = reader.readInt32();
            value.byWeekDays = reader.readArray(reader => reader.readInt32());

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.startAt = reader.readDate(); if (count == 1) return value;
            value.endAt = reader.readDate(); if (count == 2) return value;
            value.frequency = reader.readInt32(); if (count == 3) return value;
            value.interval = reader.readInt32(); if (count == 4) return value;
            value.byWeekDays = reader.readArray(reader => reader.readInt32()); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (RecurrenceRuleView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (RecurrenceRuleView | null)[] | null {
        return reader.readArray(reader => RecurrenceRuleView.deserializeCore(reader));
    }
}
