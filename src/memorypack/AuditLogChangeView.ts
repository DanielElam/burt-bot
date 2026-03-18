import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class AuditLogChangeView {
    key: string | null;
    oldValue: string | null;
    newValue: string | null;

    constructor() {
        this.key = null;
        this.oldValue = null;
        this.newValue = null;

    }

    static serialize(value: AuditLogChangeView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: AuditLogChangeView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.key);
        writer.writeString(value.oldValue);
        writer.writeString(value.newValue);

    }

    static serializeArray(value: (AuditLogChangeView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (AuditLogChangeView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => AuditLogChangeView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): AuditLogChangeView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): AuditLogChangeView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new AuditLogChangeView();
        if (count == 3) {
            value.key = reader.readString();
            value.oldValue = reader.readString();
            value.newValue = reader.readString();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.key = reader.readString(); if (count == 1) return value;
            value.oldValue = reader.readString(); if (count == 2) return value;
            value.newValue = reader.readString(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (AuditLogChangeView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (AuditLogChangeView | null)[] | null {
        return reader.readArray(reader => AuditLogChangeView.deserializeCore(reader));
    }
}
