import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { BasePrimHubInvocationMessage } from "./BasePrimHubInvocationMessage.js";
import { PrimHubMessage } from "./PrimHubMessage.js";

export class PrimHubCancelInvocationMessage implements BasePrimHubInvocationMessage {
    headers: Map<string | null, string | null> | null;
    invocationId: string | null;

    constructor() {
        this.headers = null;
        this.invocationId = null;

    }

    static serialize(value: PrimHubCancelInvocationMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubCancelInvocationMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeMap(value.headers, (writer, x) => writer.writeString(x), (writer, x) => writer.writeString(x));
        writer.writeString(value.invocationId);

    }

    static serializeArray(value: (PrimHubCancelInvocationMessage | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrimHubCancelInvocationMessage | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubCancelInvocationMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubCancelInvocationMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubCancelInvocationMessage | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrimHubCancelInvocationMessage();
        if (count == 2) {
            value.headers = reader.readMap(reader => reader.readString(), reader => reader.readString());
            value.invocationId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.headers = reader.readMap(reader => reader.readString(), reader => reader.readString()); if (count == 1) return value;
            value.invocationId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PrimHubCancelInvocationMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubCancelInvocationMessage | null)[] | null {
        return reader.readArray(reader => PrimHubCancelInvocationMessage.deserializeCore(reader));
    }
}
