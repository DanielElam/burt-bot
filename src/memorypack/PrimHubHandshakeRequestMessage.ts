import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PrimHubMessage } from "./PrimHubMessage.js";

export class PrimHubHandshakeRequestMessage implements PrimHubMessage {
    protocol: string | null;
    version: number;

    constructor() {
        this.protocol = null;
        this.version = 0;

    }

    static serialize(value: PrimHubHandshakeRequestMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubHandshakeRequestMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.protocol);
        writer.writeInt32(value.version);

    }

    static serializeArray(value: (PrimHubHandshakeRequestMessage | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrimHubHandshakeRequestMessage | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubHandshakeRequestMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubHandshakeRequestMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubHandshakeRequestMessage | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrimHubHandshakeRequestMessage();
        if (count == 2) {
            value.protocol = reader.readString();
            value.version = reader.readInt32();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.protocol = reader.readString(); if (count == 1) return value;
            value.version = reader.readInt32(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PrimHubHandshakeRequestMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubHandshakeRequestMessage | null)[] | null {
        return reader.readArray(reader => PrimHubHandshakeRequestMessage.deserializeCore(reader));
    }
}
