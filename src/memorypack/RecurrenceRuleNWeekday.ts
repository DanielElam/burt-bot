import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class RecurrenceRuleNWeekday {
    n: number;
    day: number;

    constructor() {
        this.n = 0;
        this.day = 0;

    }

    static serialize(value: RecurrenceRuleNWeekday | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: RecurrenceRuleNWeekday | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeInt32(value.n);
        writer.writeInt32(value.day);

    }

    static serializeArray(value: (RecurrenceRuleNWeekday | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (RecurrenceRuleNWeekday | null)[] | null): void {
        writer.writeArray(value, (writer, x) => RecurrenceRuleNWeekday.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): RecurrenceRuleNWeekday | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): RecurrenceRuleNWeekday | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new RecurrenceRuleNWeekday();
        if (count == 2) {
            value.n = reader.readInt32();
            value.day = reader.readInt32();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.n = reader.readInt32(); if (count == 1) return value;
            value.day = reader.readInt32(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (RecurrenceRuleNWeekday | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (RecurrenceRuleNWeekday | null)[] | null {
        return reader.readArray(reader => RecurrenceRuleNWeekday.deserializeCore(reader));
    }
}
