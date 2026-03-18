import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class LoungeBroadcastCursor {
    clanId: bigint | null;
    channelId: bigint;
    cursorPositionX: number;
    cursorPositionY: number;

    constructor() {
        this.clanId = null;
        this.channelId = 0n;
        this.cursorPositionX = 0;
        this.cursorPositionY = 0;

    }

    static serialize(value: LoungeBroadcastCursor | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: LoungeBroadcastCursor | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeNullableInt64(value.clanId);
        writer.writeInt64(value.channelId);
        writer.writeFloat32(value.cursorPositionX);
        writer.writeFloat32(value.cursorPositionY);

    }

    static serializeArray(value: (LoungeBroadcastCursor | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (LoungeBroadcastCursor | null)[] | null): void {
        writer.writeArray(value, (writer, x) => LoungeBroadcastCursor.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): LoungeBroadcastCursor | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): LoungeBroadcastCursor | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new LoungeBroadcastCursor();
        if (count == 4) {
            value.clanId = reader.readNullableInt64();
            value.channelId = reader.readInt64();
            value.cursorPositionX = reader.readFloat32();
            value.cursorPositionY = reader.readFloat32();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readNullableInt64(); if (count == 1) return value;
            value.channelId = reader.readInt64(); if (count == 2) return value;
            value.cursorPositionX = reader.readFloat32(); if (count == 3) return value;
            value.cursorPositionY = reader.readFloat32(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (LoungeBroadcastCursor | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (LoungeBroadcastCursor | null)[] | null {
        return reader.readArray(reader => LoungeBroadcastCursor.deserializeCore(reader));
    }
}
