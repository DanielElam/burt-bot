import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { BasePrimHubInvocationMessage } from "./BasePrimHubInvocationMessage.js";
import { PrimHubMessage } from "./PrimHubMessage.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class PrimHubStreamItemMessage implements BasePrimHubInvocationMessage {
    headers: Map<string | null, string | null> | null;
    invocationId: string | null;
    item: IGatewayEvent | null;

    constructor() {
        this.headers = null;
        this.invocationId = null;
        this.item = null;

    }

    static serialize(value: PrimHubStreamItemMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubStreamItemMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeMap(value.headers, (writer, x) => writer.writeString(x), (writer, x) => writer.writeString(x));
        writer.writeString(value.invocationId);
        IGatewayEvent.serializeCore(writer, value.item);

    }

    static serializeArray(value: (PrimHubStreamItemMessage | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrimHubStreamItemMessage | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubStreamItemMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubStreamItemMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubStreamItemMessage | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrimHubStreamItemMessage();
        if (count == 3) {
            value.headers = reader.readMap(reader => reader.readString(), reader => reader.readString());
            value.invocationId = reader.readString();
            value.item = IGatewayEvent.deserializeCore(reader);

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.headers = reader.readMap(reader => reader.readString(), reader => reader.readString()); if (count == 1) return value;
            value.invocationId = reader.readString(); if (count == 2) return value;
            value.item = IGatewayEvent.deserializeCore(reader); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PrimHubStreamItemMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubStreamItemMessage | null)[] | null {
        return reader.readArray(reader => PrimHubStreamItemMessage.deserializeCore(reader));
    }
}
