import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

import { MagicGenerationDataPending } from "./MagicGenerationDataPending.js"; 
import { MagicGenerationDataDone } from "./MagicGenerationDataDone.js"; 
import { MagicGenerationDataError } from "./MagicGenerationDataError.js"; 

export abstract class MagicGenerationData {
    static serialize(value: MagicGenerationData | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MagicGenerationData | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }
        else if (value instanceof MagicGenerationDataPending) {
            writer.writeUnionHeader(0);
            MagicGenerationDataPending.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MagicGenerationDataDone) {
            writer.writeUnionHeader(1);
            MagicGenerationDataDone.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MagicGenerationDataError) {
            writer.writeUnionHeader(2);
            MagicGenerationDataError.serializeCore(writer, value);
            return;
        }

        else {
            throw new Error("Concrete type is not in MemoryPackUnion");
        }
    }

    static serializeArray(value: MagicGenerationData[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: MagicGenerationData[] | null): void {
        writer.writeArray(value, (writer, x) => MagicGenerationData.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MagicGenerationData | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MagicGenerationData | null {
        const [ok, tag] = reader.tryReadUnionHeader();
        if (!ok) {
            return null;
        }

        switch (tag) {
            case 0:
                return MagicGenerationDataPending.deserializeCore(reader);
            case 1:
                return MagicGenerationDataDone.deserializeCore(reader);
            case 2:
                return MagicGenerationDataError.deserializeCore(reader);

            default:
                throw new Error("Tag is not found in this MemoryPackUnion");
        }
    }

    static deserializeArray(buffer: ArrayBuffer): (MagicGenerationData | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MagicGenerationData | null)[] | null {
        return reader.readArray(reader => MagicGenerationData.deserializeCore(reader));
    }
}
