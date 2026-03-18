import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ActivitySecrets {
    join: string | null;
    spectate: string | null;
    match: string | null;

    constructor() {
        this.join = null;
        this.spectate = null;
        this.match = null;

    }

    static serialize(value: ActivitySecrets | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ActivitySecrets | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.join);
        writer.writeString(value.spectate);
        writer.writeString(value.match);

    }

    static serializeArray(value: (ActivitySecrets | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ActivitySecrets | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ActivitySecrets.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ActivitySecrets | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ActivitySecrets | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ActivitySecrets();
        if (count == 3) {
            value.join = reader.readString();
            value.spectate = reader.readString();
            value.match = reader.readString();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.join = reader.readString(); if (count == 1) return value;
            value.spectate = reader.readString(); if (count == 2) return value;
            value.match = reader.readString(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ActivitySecrets | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ActivitySecrets | null)[] | null {
        return reader.readArray(reader => ActivitySecrets.deserializeCore(reader));
    }
}
