import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { BasePrimHubInvocationMessage } from "./BasePrimHubInvocationMessage.js";
import { PrimHubMessage } from "./PrimHubMessage.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class PrimHubStreamInvocationMessage implements BasePrimHubInvocationMessage {
    headers: Map<string | null, string | null> | null;
    invocationId: string | null;
    target: string | null;
    arguments: (IGatewayEvent | null)[] | null;
    streamIds: (string | null)[] | null;

    constructor() {
        this.headers = null;
        this.invocationId = null;
        this.target = null;
        this.arguments = null;
        this.streamIds = null;

    }

    static serialize(value: PrimHubStreamInvocationMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubStreamInvocationMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeMap(value.headers, (writer, x) => writer.writeString(x), (writer, x) => writer.writeString(x));
        writer.writeString(value.invocationId);
        writer.writeString(value.target);
        writer.writeArray(value.arguments, (writer, x) => IGatewayEvent.serializeCore(writer, x));
        writer.writeArray(value.streamIds, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (PrimHubStreamInvocationMessage | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrimHubStreamInvocationMessage | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubStreamInvocationMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubStreamInvocationMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubStreamInvocationMessage | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrimHubStreamInvocationMessage();
        if (count == 5) {
            value.headers = reader.readMap(reader => reader.readString(), reader => reader.readString());
            value.invocationId = reader.readString();
            value.target = reader.readString();
            value.arguments = reader.readArray(reader => IGatewayEvent.deserializeCore(reader));
            value.streamIds = reader.readArray(reader => reader.readString());

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.headers = reader.readMap(reader => reader.readString(), reader => reader.readString()); if (count == 1) return value;
            value.invocationId = reader.readString(); if (count == 2) return value;
            value.target = reader.readString(); if (count == 3) return value;
            value.arguments = reader.readArray(reader => IGatewayEvent.deserializeCore(reader)); if (count == 4) return value;
            value.streamIds = reader.readArray(reader => reader.readString()); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PrimHubStreamInvocationMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubStreamInvocationMessage | null)[] | null {
        return reader.readArray(reader => PrimHubStreamInvocationMessage.deserializeCore(reader));
    }
}
