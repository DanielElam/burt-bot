import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class LoungeBroadcast {
    clanId: string | null;
    channelId: string | null;
    elementsSerialized: number[] | null;

    constructor() {
        this.clanId = null;
        this.channelId = null;
        this.elementsSerialized = null;

    }

    static serialize(value: LoungeBroadcast | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: LoungeBroadcast | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        writer.writeArray(value.elementsSerialized, (writer, x) => writer.writeUint8(x));

    }

    static serializeArray(value: (LoungeBroadcast | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (LoungeBroadcast | null)[] | null): void {
        writer.writeArray(value, (writer, x) => LoungeBroadcast.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): LoungeBroadcast | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): LoungeBroadcast | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new LoungeBroadcast();
        if (count == 3) {
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.elementsSerialized = reader.readArray(reader => reader.readUint8());

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;
            value.elementsSerialized = reader.readArray(reader => reader.readUint8()); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (LoungeBroadcast | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (LoungeBroadcast | null)[] | null {
        return reader.readArray(reader => LoungeBroadcast.deserializeCore(reader));
    }
}
