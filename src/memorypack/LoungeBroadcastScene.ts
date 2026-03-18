import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class LoungeBroadcastScene implements IGatewayEvent {
    clanId: bigint | null;
    channelId: bigint;
    elementsSerialized: number[] | null;

    constructor() {
        this.clanId = null;
        this.channelId = 0n;
        this.elementsSerialized = null;

    }

    static serialize(value: LoungeBroadcastScene | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: LoungeBroadcastScene | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeNullableInt64(value.clanId);
        writer.writeInt64(value.channelId);
        writer.writeArray(value.elementsSerialized, (writer, x) => writer.writeUint8(x));

    }

    static serializeArray(value: (LoungeBroadcastScene | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (LoungeBroadcastScene | null)[] | null): void {
        writer.writeArray(value, (writer, x) => LoungeBroadcastScene.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): LoungeBroadcastScene | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): LoungeBroadcastScene | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new LoungeBroadcastScene();
        if (count == 3) {
            value.clanId = reader.readNullableInt64();
            value.channelId = reader.readInt64();
            value.elementsSerialized = reader.readArray(reader => reader.readUint8());

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readNullableInt64(); if (count == 1) return value;
            value.channelId = reader.readInt64(); if (count == 2) return value;
            value.elementsSerialized = reader.readArray(reader => reader.readUint8()); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (LoungeBroadcastScene | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (LoungeBroadcastScene | null)[] | null {
        return reader.readArray(reader => LoungeBroadcastScene.deserializeCore(reader));
    }
}
