import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

import { PrimHubAckMessage } from "./PrimHubAckMessage.js"; 
import { PrimHubCloseMessage } from "./PrimHubCloseMessage.js"; 
import { PrimHubHandshakeRequestMessage } from "./PrimHubHandshakeRequestMessage.js"; 
import { PrimHubHandshakeResponseMessage } from "./PrimHubHandshakeResponseMessage.js"; 
import { PrimHubPingMessage } from "./PrimHubPingMessage.js"; 
import { PrimHubSequenceMessage } from "./PrimHubSequenceMessage.js"; 
import { PrimHubStreamBindingFailureMessage } from "./PrimHubStreamBindingFailureMessage.js"; 
import { PrimHubInvocationMessage } from "./PrimHubInvocationMessage.js"; 
import { PrimHubStreamInvocationMessage } from "./PrimHubStreamInvocationMessage.js"; 
import { PrimHubCancelInvocationMessage } from "./PrimHubCancelInvocationMessage.js"; 
import { PrimHubStreamItemMessage } from "./PrimHubStreamItemMessage.js"; 
import { PrimHubCompletionMessage } from "./PrimHubCompletionMessage.js"; 

export abstract class PrimHubMessage {
    static serialize(value: PrimHubMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }
        else if (value instanceof PrimHubAckMessage) {
            writer.writeUnionHeader(0);
            PrimHubAckMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubCloseMessage) {
            writer.writeUnionHeader(1);
            PrimHubCloseMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubHandshakeRequestMessage) {
            writer.writeUnionHeader(2);
            PrimHubHandshakeRequestMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubHandshakeResponseMessage) {
            writer.writeUnionHeader(3);
            PrimHubHandshakeResponseMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubPingMessage) {
            writer.writeUnionHeader(4);
            PrimHubPingMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubSequenceMessage) {
            writer.writeUnionHeader(5);
            PrimHubSequenceMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubStreamBindingFailureMessage) {
            writer.writeUnionHeader(6);
            PrimHubStreamBindingFailureMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubInvocationMessage) {
            writer.writeUnionHeader(7);
            PrimHubInvocationMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubStreamInvocationMessage) {
            writer.writeUnionHeader(8);
            PrimHubStreamInvocationMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubCancelInvocationMessage) {
            writer.writeUnionHeader(9);
            PrimHubCancelInvocationMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubStreamItemMessage) {
            writer.writeUnionHeader(10);
            PrimHubStreamItemMessage.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PrimHubCompletionMessage) {
            writer.writeUnionHeader(11);
            PrimHubCompletionMessage.serializeCore(writer, value);
            return;
        }

        else {
            throw new Error("Concrete type is not in MemoryPackUnion");
        }
    }

    static serializeArray(value: PrimHubMessage[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: PrimHubMessage[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubMessage | null {
        const [ok, tag] = reader.tryReadUnionHeader();
        if (!ok) {
            return null;
        }

        switch (tag) {
            case 0:
                return PrimHubAckMessage.deserializeCore(reader);
            case 1:
                return PrimHubCloseMessage.deserializeCore(reader);
            case 2:
                return PrimHubHandshakeRequestMessage.deserializeCore(reader);
            case 3:
                return PrimHubHandshakeResponseMessage.deserializeCore(reader);
            case 4:
                return PrimHubPingMessage.deserializeCore(reader);
            case 5:
                return PrimHubSequenceMessage.deserializeCore(reader);
            case 6:
                return PrimHubStreamBindingFailureMessage.deserializeCore(reader);
            case 7:
                return PrimHubInvocationMessage.deserializeCore(reader);
            case 8:
                return PrimHubStreamInvocationMessage.deserializeCore(reader);
            case 9:
                return PrimHubCancelInvocationMessage.deserializeCore(reader);
            case 10:
                return PrimHubStreamItemMessage.deserializeCore(reader);
            case 11:
                return PrimHubCompletionMessage.deserializeCore(reader);

            default:
                throw new Error("Tag is not found in this MemoryPackUnion");
        }
    }

    static deserializeArray(buffer: ArrayBuffer): (PrimHubMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubMessage | null)[] | null {
        return reader.readArray(reader => PrimHubMessage.deserializeCore(reader));
    }
}
