import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { BasePrimHubInvocationMessage } from "./BasePrimHubInvocationMessage.js";
import { PrimHubMessage } from "./PrimHubMessage.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class PrimHubCompletionMessage implements BasePrimHubInvocationMessage {
    headers: Map<string | null, string | null> | null;
    invocationId: string | null;
    error: string | null;
    hasResult: boolean;
    result: IGatewayEvent | null;

    constructor() {
        this.headers = null;
        this.invocationId = null;
        this.error = null;
        this.hasResult = false;
        this.result = null;

    }

    static serialize(value: PrimHubCompletionMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubCompletionMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeMap(value.headers, (writer, x) => writer.writeString(x), (writer, x) => writer.writeString(x));
        writer.writeString(value.invocationId);
        writer.writeString(value.error);
        writer.writeBoolean(value.hasResult);
        IGatewayEvent.serializeCore(writer, value.result);

    }

    static serializeArray(value: (PrimHubCompletionMessage | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrimHubCompletionMessage | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubCompletionMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubCompletionMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubCompletionMessage | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrimHubCompletionMessage();
        if (count == 5) {
            value.headers = reader.readMap(reader => reader.readString(), reader => reader.readString());
            value.invocationId = reader.readString();
            value.error = reader.readString();
            value.hasResult = reader.readBoolean();
            value.result = IGatewayEvent.deserializeCore(reader);

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.headers = reader.readMap(reader => reader.readString(), reader => reader.readString()); if (count == 1) return value;
            value.invocationId = reader.readString(); if (count == 2) return value;
            value.error = reader.readString(); if (count == 3) return value;
            value.hasResult = reader.readBoolean(); if (count == 4) return value;
            value.result = IGatewayEvent.deserializeCore(reader); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PrimHubCompletionMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubCompletionMessage | null)[] | null {
        return reader.readArray(reader => PrimHubCompletionMessage.deserializeCore(reader));
    }
}
