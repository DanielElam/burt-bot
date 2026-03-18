import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class UsernameHistoryEntryView {
    username: string | null;
    changedAt: Date;

    constructor() {
        this.username = null;
        this.changedAt = new Date(0);

    }

    static serialize(value: UsernameHistoryEntryView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UsernameHistoryEntryView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.username);
        writer.writeDate(value.changedAt);

    }

    static serializeArray(value: (UsernameHistoryEntryView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UsernameHistoryEntryView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UsernameHistoryEntryView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UsernameHistoryEntryView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UsernameHistoryEntryView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UsernameHistoryEntryView();
        if (count == 2) {
            value.username = reader.readString();
            value.changedAt = reader.readDate();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.username = reader.readString(); if (count == 1) return value;
            value.changedAt = reader.readDate(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UsernameHistoryEntryView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UsernameHistoryEntryView | null)[] | null {
        return reader.readArray(reader => UsernameHistoryEntryView.deserializeCore(reader));
    }
}
