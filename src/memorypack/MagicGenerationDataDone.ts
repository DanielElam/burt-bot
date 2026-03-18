import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MagicGenerationData } from "./MagicGenerationData.js";

export class MagicGenerationDataDone implements MagicGenerationData {
    html: string | null;

    constructor() {
        this.html = null;

    }

    static serialize(value: MagicGenerationDataDone | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MagicGenerationDataDone | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeString(value.html);

    }

    static serializeArray(value: (MagicGenerationDataDone | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MagicGenerationDataDone | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MagicGenerationDataDone.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MagicGenerationDataDone | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MagicGenerationDataDone | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MagicGenerationDataDone();
        if (count == 1) {
            value.html = reader.readString();

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.html = reader.readString(); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MagicGenerationDataDone | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MagicGenerationDataDone | null)[] | null {
        return reader.readArray(reader => MagicGenerationDataDone.deserializeCore(reader));
    }
}
