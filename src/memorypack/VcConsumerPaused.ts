import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VcConsumerPaused {
    consumerId: string | null;

    constructor() {
        this.consumerId = null;

    }

    static serialize(value: VcConsumerPaused | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcConsumerPaused | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeString(value.consumerId);

    }

    static serializeArray(value: (VcConsumerPaused | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcConsumerPaused | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcConsumerPaused.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcConsumerPaused | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcConsumerPaused | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcConsumerPaused();
        if (count == 1) {
            value.consumerId = reader.readString();

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.consumerId = reader.readString(); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcConsumerPaused | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcConsumerPaused | null)[] | null {
        return reader.readArray(reader => VcConsumerPaused.deserializeCore(reader));
    }
}
