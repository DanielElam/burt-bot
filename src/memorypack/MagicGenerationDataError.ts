import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MagicGenerationData } from "./MagicGenerationData.js";

export class MagicGenerationDataError implements MagicGenerationData {
    message: string | null;
    code: string | null;

    constructor() {
        this.message = null;
        this.code = null;

    }

    static serialize(value: MagicGenerationDataError | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MagicGenerationDataError | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.message);
        writer.writeString(value.code);

    }

    static serializeArray(value: (MagicGenerationDataError | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MagicGenerationDataError | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MagicGenerationDataError.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MagicGenerationDataError | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MagicGenerationDataError | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MagicGenerationDataError();
        if (count == 2) {
            value.message = reader.readString();
            value.code = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.message = reader.readString(); if (count == 1) return value;
            value.code = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MagicGenerationDataError | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MagicGenerationDataError | null)[] | null {
        return reader.readArray(reader => MagicGenerationDataError.deserializeCore(reader));
    }
}
