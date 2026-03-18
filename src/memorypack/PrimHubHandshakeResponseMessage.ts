import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PrimHubMessage } from "./PrimHubMessage.js";

export class PrimHubHandshakeResponseMessage implements PrimHubMessage {
    error: string | null;

    constructor() {
        this.error = null;

    }

    static serialize(value: PrimHubHandshakeResponseMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubHandshakeResponseMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeString(value.error);

    }

    static serializeArray(value: (PrimHubHandshakeResponseMessage | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrimHubHandshakeResponseMessage | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubHandshakeResponseMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubHandshakeResponseMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubHandshakeResponseMessage | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrimHubHandshakeResponseMessage();
        if (count == 1) {
            value.error = reader.readString();

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.error = reader.readString(); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PrimHubHandshakeResponseMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubHandshakeResponseMessage | null)[] | null {
        return reader.readArray(reader => PrimHubHandshakeResponseMessage.deserializeCore(reader));
    }
}
