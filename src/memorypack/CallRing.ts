import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class CallRing implements IGatewayEvent {
    channelId: string | null;
    callerId: string | null;
    callerUsername: string | null;
    callerDisplayName: string | null;

    constructor() {
        this.channelId = null;
        this.callerId = null;
        this.callerUsername = null;
        this.callerDisplayName = null;

    }

    static serialize(value: CallRing | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CallRing | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.channelId);
        writer.writeString(value.callerId);
        writer.writeString(value.callerUsername);
        writer.writeString(value.callerDisplayName);

    }

    static serializeArray(value: (CallRing | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CallRing | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CallRing.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CallRing | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CallRing | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CallRing();
        if (count == 4) {
            value.channelId = reader.readString();
            value.callerId = reader.readString();
            value.callerUsername = reader.readString();
            value.callerDisplayName = reader.readString();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channelId = reader.readString(); if (count == 1) return value;
            value.callerId = reader.readString(); if (count == 2) return value;
            value.callerUsername = reader.readString(); if (count == 3) return value;
            value.callerDisplayName = reader.readString(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CallRing | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CallRing | null)[] | null {
        return reader.readArray(reader => CallRing.deserializeCore(reader));
    }
}
