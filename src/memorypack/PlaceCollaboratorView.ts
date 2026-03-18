import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PlaceCollaboratorRole } from "./PlaceCollaboratorRole.js";

export class PlaceCollaboratorView {
    userId: string | null;
    role: PlaceCollaboratorRole;
    addedAt: Date;

    constructor() {
        this.userId = null;
        this.role = 0;
        this.addedAt = new Date(0);

    }

    static serialize(value: PlaceCollaboratorView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PlaceCollaboratorView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.userId);
        writer.writeInt32(value.role);
        writer.writeDate(value.addedAt);

    }

    static serializeArray(value: (PlaceCollaboratorView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PlaceCollaboratorView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PlaceCollaboratorView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PlaceCollaboratorView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PlaceCollaboratorView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PlaceCollaboratorView();
        if (count == 3) {
            value.userId = reader.readString();
            value.role = reader.readInt32();
            value.addedAt = reader.readDate();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.userId = reader.readString(); if (count == 1) return value;
            value.role = reader.readInt32(); if (count == 2) return value;
            value.addedAt = reader.readDate(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PlaceCollaboratorView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PlaceCollaboratorView | null)[] | null {
        return reader.readArray(reader => PlaceCollaboratorView.deserializeCore(reader));
    }
}
