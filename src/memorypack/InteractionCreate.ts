import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class InteractionCreate implements IGatewayEvent {
    interactionId: string | null;
    channelId: string | null;
    applicationId: string | null;
    commandName: string | null;
    interactionType: number;

    constructor() {
        this.interactionId = null;
        this.channelId = null;
        this.applicationId = null;
        this.commandName = null;
        this.interactionType = 0;

    }

    static serialize(value: InteractionCreate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: InteractionCreate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.interactionId);
        writer.writeString(value.channelId);
        writer.writeString(value.applicationId);
        writer.writeString(value.commandName);
        writer.writeInt32(value.interactionType);

    }

    static serializeArray(value: (InteractionCreate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (InteractionCreate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => InteractionCreate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): InteractionCreate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): InteractionCreate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new InteractionCreate();
        if (count == 5) {
            value.interactionId = reader.readString();
            value.channelId = reader.readString();
            value.applicationId = reader.readString();
            value.commandName = reader.readString();
            value.interactionType = reader.readInt32();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.interactionId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;
            value.applicationId = reader.readString(); if (count == 3) return value;
            value.commandName = reader.readString(); if (count == 4) return value;
            value.interactionType = reader.readInt32(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (InteractionCreate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (InteractionCreate | null)[] | null {
        return reader.readArray(reader => InteractionCreate.deserializeCore(reader));
    }
}
