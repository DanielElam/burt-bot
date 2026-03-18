import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PrimHubMessage } from "./PrimHubMessage.js";

import { PrimHubInvocationMessage } from "./PrimHubInvocationMessage.js"; 
import { PrimHubStreamInvocationMessage } from "./PrimHubStreamInvocationMessage.js"; 
import { PrimHubCancelInvocationMessage } from "./PrimHubCancelInvocationMessage.js"; 
import { PrimHubStreamItemMessage } from "./PrimHubStreamItemMessage.js"; 
import { PrimHubCompletionMessage } from "./PrimHubCompletionMessage.js"; 

export abstract class BasePrimHubInvocationMessage {
    static serialize(value: BasePrimHubInvocationMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: BasePrimHubInvocationMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }
        else if (value instanceof PrimHubInvocationMessage) {
            writer.writeUnionHeader(0);
            PrimHubInvocationMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubStreamInvocationMessage) {
            writer.writeUnionHeader(1);
            PrimHubStreamInvocationMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubCancelInvocationMessage) {
            writer.writeUnionHeader(2);
            PrimHubCancelInvocationMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubStreamItemMessage) {
            writer.writeUnionHeader(3);
            PrimHubStreamItemMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubCompletionMessage) {
            writer.writeUnionHeader(4);
            PrimHubCompletionMessage.serializeCore(writer, value);
            return;
        }

        else {
            throw new Error("Concrete type is not in MemoryPackUnion");
        }
    }

    static serializeArray(value: BasePrimHubInvocationMessage[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: BasePrimHubInvocationMessage[] | null): void {
        writer.writeArray(value, (writer, x) => BasePrimHubInvocationMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): BasePrimHubInvocationMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): BasePrimHubInvocationMessage | null {
        const [ok, tag] = reader.tryReadUnionHeader();
        if (!ok) {
            return null;
        }

        switch (tag) {
            case 0:
                return PrimHubInvocationMessage.deserializeCore(reader);
            case 1:
                return PrimHubStreamInvocationMessage.deserializeCore(reader);
            case 2:
                return PrimHubCancelInvocationMessage.deserializeCore(reader);
            case 3:
                return PrimHubStreamItemMessage.deserializeCore(reader);
            case 4:
                return PrimHubCompletionMessage.deserializeCore(reader);

            default:
                throw new Error("Tag is not found in this MemoryPackUnion");
        }
    }

    static deserializeArray(buffer: ArrayBuffer): (BasePrimHubInvocationMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (BasePrimHubInvocationMessage | null)[] | null {
        return reader.readArray(reader => BasePrimHubInvocationMessage.deserializeCore(reader));
    }
}
