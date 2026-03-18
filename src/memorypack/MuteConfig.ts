import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MuteConfig {
    durationSeconds: number | null;
    endTime: Date | null;

    constructor() {
        this.durationSeconds = null;
        this.endTime = null;

    }

    static serialize(value: MuteConfig | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MuteConfig | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeNullableInt32(value.durationSeconds);
        writer.writeNullableDate(value.endTime);

    }

    static serializeArray(value: (MuteConfig | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MuteConfig | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MuteConfig.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MuteConfig | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MuteConfig | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MuteConfig();
        if (count == 2) {
            value.durationSeconds = reader.readNullableInt32();
            value.endTime = reader.readNullableDate();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.durationSeconds = reader.readNullableInt32(); if (count == 1) return value;
            value.endTime = reader.readNullableDate(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MuteConfig | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MuteConfig | null)[] | null {
        return reader.readArray(reader => MuteConfig.deserializeCore(reader));
    }
}
