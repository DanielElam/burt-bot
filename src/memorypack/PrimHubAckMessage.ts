import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PrimHubMessage } from "./PrimHubMessage.js";

export class PrimHubAckMessage implements PrimHubMessage {
    sequenceId: number;

    constructor() {
        this.sequenceId = 0;

    }

    static serialize(value: PrimHubAckMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubAckMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeUint32(value.sequenceId);

    }

    static serializeArray(value: (PrimHubAckMessage | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrimHubAckMessage | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubAckMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubAckMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubAckMessage | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrimHubAckMessage();
        if (count == 1) {
            value.sequenceId = reader.readUint32();

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.sequenceId = reader.readUint32(); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PrimHubAckMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubAckMessage | null)[] | null {
        return reader.readArray(reader => PrimHubAckMessage.deserializeCore(reader));
    }
}
