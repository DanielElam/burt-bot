import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ClanListEntryView {
    clanId: string | null;
    folderName: string | null;
    folderClanIds: (string | null)[] | null;

    constructor() {
        this.clanId = null;
        this.folderName = null;
        this.folderClanIds = null;

    }

    static serialize(value: ClanListEntryView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanListEntryView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.clanId);
        writer.writeString(value.folderName);
        writer.writeArray(value.folderClanIds, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (ClanListEntryView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanListEntryView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanListEntryView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanListEntryView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanListEntryView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanListEntryView();
        if (count == 3) {
            value.clanId = reader.readString();
            value.folderName = reader.readString();
            value.folderClanIds = reader.readArray(reader => reader.readString());

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.folderName = reader.readString(); if (count == 2) return value;
            value.folderClanIds = reader.readArray(reader => reader.readString()); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanListEntryView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanListEntryView | null)[] | null {
        return reader.readArray(reader => ClanListEntryView.deserializeCore(reader));
    }
}
