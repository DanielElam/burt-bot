import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class PermissionAllowDenyView {
    allow: string | null;
    deny: string | null;

    constructor() {
        this.allow = null;
        this.deny = null;

    }

    static serialize(value: PermissionAllowDenyView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PermissionAllowDenyView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.allow);
        writer.writeString(value.deny);

    }

    static serializeArray(value: (PermissionAllowDenyView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PermissionAllowDenyView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PermissionAllowDenyView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PermissionAllowDenyView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PermissionAllowDenyView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PermissionAllowDenyView();
        if (count == 2) {
            value.allow = reader.readString();
            value.deny = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.allow = reader.readString(); if (count == 1) return value;
            value.deny = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PermissionAllowDenyView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PermissionAllowDenyView | null)[] | null {
        return reader.readArray(reader => PermissionAllowDenyView.deserializeCore(reader));
    }
}
