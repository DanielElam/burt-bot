import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ActivityType } from "./ActivityType.js";

export class MessageActivityView {
    type: ActivityType;
    sessionId: string | null;
    partyId: string | null;

    constructor() {
        this.type = 0;
        this.sessionId = null;
        this.partyId = null;

    }

    static serialize(value: MessageActivityView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageActivityView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeInt32(value.type);
        writer.writeString(value.sessionId);
        writer.writeString(value.partyId);

    }

    static serializeArray(value: (MessageActivityView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageActivityView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageActivityView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageActivityView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageActivityView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageActivityView();
        if (count == 3) {
            value.type = reader.readInt32();
            value.sessionId = reader.readString();
            value.partyId = reader.readString();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.sessionId = reader.readString(); if (count == 2) return value;
            value.partyId = reader.readString(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageActivityView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageActivityView | null)[] | null {
        return reader.readArray(reader => MessageActivityView.deserializeCore(reader));
    }
}
