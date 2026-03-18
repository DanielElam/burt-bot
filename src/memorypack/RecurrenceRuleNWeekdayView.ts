import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class RecurrenceRuleNWeekdayView {

    constructor() {

    }

    static serialize(value: RecurrenceRuleNWeekdayView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: RecurrenceRuleNWeekdayView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(0);

    }

    static serializeArray(value: (RecurrenceRuleNWeekdayView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (RecurrenceRuleNWeekdayView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => RecurrenceRuleNWeekdayView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): RecurrenceRuleNWeekdayView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): RecurrenceRuleNWeekdayView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new RecurrenceRuleNWeekdayView();
        if (count == 0) {

        }
        else if (count > 0) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (RecurrenceRuleNWeekdayView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (RecurrenceRuleNWeekdayView | null)[] | null {
        return reader.readArray(reader => RecurrenceRuleNWeekdayView.deserializeCore(reader));
    }
}
