import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PrimHubMessage } from "./PrimHubMessage.js";

export class PrimHubSequenceMessage implements PrimHubMessage {
    sequenceId: number;

    constructor() {
        this.sequenceId = 0;

    }

    static serialize(value: PrimHubSequenceMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubSequenceMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeUint32(value.sequenceId);

    }

    static serializeArray(value: (PrimHubSequenceMessage | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrimHubSequenceMessage | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubSequenceMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubSequenceMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubSequenceMessage | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrimHubSequenceMessage();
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

    static deserializeArray(buffer: ArrayBuffer): (PrimHubSequenceMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubSequenceMessage | null)[] | null {
        return reader.readArray(reader => PrimHubSequenceMessage.deserializeCore(reader));
    }
}
