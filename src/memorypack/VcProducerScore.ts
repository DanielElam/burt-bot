import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { VcScore } from "./VcScore.js";

export class VcProducerScore implements IGatewayEvent {
    score: (VcScore | null)[] | null;

    constructor() {
        this.score = null;

    }

    static serialize(value: VcProducerScore | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcProducerScore | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeArray(value.score, (writer, x) => VcScore.serializeCore(writer, x));

    }

    static serializeArray(value: (VcProducerScore | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcProducerScore | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcProducerScore.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcProducerScore | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcProducerScore | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcProducerScore();
        if (count == 1) {
            value.score = reader.readArray(reader => VcScore.deserializeCore(reader));

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.score = reader.readArray(reader => VcScore.deserializeCore(reader)); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcProducerScore | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcProducerScore | null)[] | null {
        return reader.readArray(reader => VcProducerScore.deserializeCore(reader));
    }
}
