import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MagicGenerationData } from "./MagicGenerationData.js";

export class MagicGenerationDataPending implements MagicGenerationData {

    constructor() {

    }

    static serialize(value: MagicGenerationDataPending | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MagicGenerationDataPending | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(0);

    }

    static serializeArray(value: (MagicGenerationDataPending | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MagicGenerationDataPending | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MagicGenerationDataPending.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MagicGenerationDataPending | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MagicGenerationDataPending | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MagicGenerationDataPending();
        if (count == 0) {

        }
        else if (count > 0) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MagicGenerationDataPending | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MagicGenerationDataPending | null)[] | null {
        return reader.readArray(reader => MagicGenerationDataPending.deserializeCore(reader));
    }
}
