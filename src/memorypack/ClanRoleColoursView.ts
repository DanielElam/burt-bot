import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ClanRoleColoursView {
    primary: number;
    secondary: number | null;
    tertiary: number | null;

    constructor() {
        this.primary = 0;
        this.secondary = null;
        this.tertiary = null;

    }

    static serialize(value: ClanRoleColoursView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanRoleColoursView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeInt32(value.primary);
        writer.writeNullableInt32(value.secondary);
        writer.writeNullableInt32(value.tertiary);

    }

    static serializeArray(value: (ClanRoleColoursView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanRoleColoursView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanRoleColoursView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanRoleColoursView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanRoleColoursView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanRoleColoursView();
        if (count == 3) {
            value.primary = reader.readInt32();
            value.secondary = reader.readNullableInt32();
            value.tertiary = reader.readNullableInt32();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.primary = reader.readInt32(); if (count == 1) return value;
            value.secondary = reader.readNullableInt32(); if (count == 2) return value;
            value.tertiary = reader.readNullableInt32(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanRoleColoursView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanRoleColoursView | null)[] | null {
        return reader.readArray(reader => ClanRoleColoursView.deserializeCore(reader));
    }
}
