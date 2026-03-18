import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { RecurrenceRuleNWeekday } from "./RecurrenceRuleNWeekday.js";

export class RecurrenceRule {
    startAt: Date;
    endAt: Date;
    frequency: number;
    interval: number;
    byWeekDays: number[] | null;
    nWeekdays: (RecurrenceRuleNWeekday | null)[] | null;
    byMonths: number[] | null;
    byMonthsDay: number[] | null;
    byYearDays: number[] | null;
    count: number | null;

    constructor() {
        this.startAt = new Date(0);
        this.endAt = new Date(0);
        this.frequency = 0;
        this.interval = 0;
        this.byWeekDays = null;
        this.nWeekdays = null;
        this.byMonths = null;
        this.byMonthsDay = null;
        this.byYearDays = null;
        this.count = null;

    }

    static serialize(value: RecurrenceRule | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: RecurrenceRule | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(10);
        writer.writeDate(value.startAt);
        writer.writeDate(value.endAt);
        writer.writeInt32(value.frequency);
        writer.writeInt32(value.interval);
        writer.writeArray(value.byWeekDays, (writer, x) => writer.writeInt32(x));
        writer.writeArray(value.nWeekdays, (writer, x) => RecurrenceRuleNWeekday.serializeCore(writer, x));
        writer.writeArray(value.byMonths, (writer, x) => writer.writeInt32(x));
        writer.writeArray(value.byMonthsDay, (writer, x) => writer.writeInt32(x));
        writer.writeArray(value.byYearDays, (writer, x) => writer.writeInt32(x));
        writer.writeNullableInt32(value.count);

    }

    static serializeArray(value: (RecurrenceRule | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (RecurrenceRule | null)[] | null): void {
        writer.writeArray(value, (writer, x) => RecurrenceRule.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): RecurrenceRule | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): RecurrenceRule | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new RecurrenceRule();
        if (count == 10) {
            value.startAt = reader.readDate();
            value.endAt = reader.readDate();
            value.frequency = reader.readInt32();
            value.interval = reader.readInt32();
            value.byWeekDays = reader.readArray(reader => reader.readInt32());
            value.nWeekdays = reader.readArray(reader => RecurrenceRuleNWeekday.deserializeCore(reader));
            value.byMonths = reader.readArray(reader => reader.readInt32());
            value.byMonthsDay = reader.readArray(reader => reader.readInt32());
            value.byYearDays = reader.readArray(reader => reader.readInt32());
            value.count = reader.readNullableInt32();

        }
        else if (count > 10) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.startAt = reader.readDate(); if (count == 1) return value;
            value.endAt = reader.readDate(); if (count == 2) return value;
            value.frequency = reader.readInt32(); if (count == 3) return value;
            value.interval = reader.readInt32(); if (count == 4) return value;
            value.byWeekDays = reader.readArray(reader => reader.readInt32()); if (count == 5) return value;
            value.nWeekdays = reader.readArray(reader => RecurrenceRuleNWeekday.deserializeCore(reader)); if (count == 6) return value;
            value.byMonths = reader.readArray(reader => reader.readInt32()); if (count == 7) return value;
            value.byMonthsDay = reader.readArray(reader => reader.readInt32()); if (count == 8) return value;
            value.byYearDays = reader.readArray(reader => reader.readInt32()); if (count == 9) return value;
            value.count = reader.readNullableInt32(); if (count == 10) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (RecurrenceRule | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (RecurrenceRule | null)[] | null {
        return reader.readArray(reader => RecurrenceRule.deserializeCore(reader));
    }
}
