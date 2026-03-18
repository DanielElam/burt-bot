import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VcConsumerResumed {
    consumerId: string | null;

    constructor() {
        this.consumerId = null;

    }

    static serialize(value: VcConsumerResumed | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcConsumerResumed | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeString(value.consumerId);

    }

    static serializeArray(value: (VcConsumerResumed | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcConsumerResumed | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcConsumerResumed.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcConsumerResumed | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcConsumerResumed | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcConsumerResumed();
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

    static deserializeArray(buffer: ArrayBuffer): (VcConsumerResumed | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcConsumerResumed | null)[] | null {
        return reader.readArray(reader => VcConsumerResumed.deserializeCore(reader));
    }
}
