import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { GatewayIntents } from "./GatewayIntents.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ClientProperties } from "./ClientProperties.js";
import { Presence } from "./Presence.js";

export class Identify implements IGatewayEvent {
    properties: ClientProperties | null;
    largeThreshold: number | null;
    shardId: number;
    shardCount: number | null;
    presence: Presence | null;
    intents: number | null;

    constructor() {
        this.properties = null;
        this.largeThreshold = null;
        this.shardId = 0;
        this.shardCount = null;
        this.presence = null;
        this.intents = null;

    }

    static serialize(value: Identify | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: Identify | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        ClientProperties.serializeCore(writer, value.properties);
        writer.writeNullableInt32(value.largeThreshold);
        writer.writeInt32(value.shardId);
        writer.writeNullableInt32(value.shardCount);
        Presence.serializeCore(writer, value.presence);
        writer.writeNullableInt32(value.intents);

    }

    static serializeArray(value: (Identify | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (Identify | null)[] | null): void {
        writer.writeArray(value, (writer, x) => Identify.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): Identify | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): Identify | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new Identify();
        if (count == 6) {
            value.properties = ClientProperties.deserializeCore(reader);
            value.largeThreshold = reader.readNullableInt32();
            value.shardId = reader.readInt32();
            value.shardCount = reader.readNullableInt32();
            value.presence = Presence.deserializeCore(reader);
            value.intents = reader.readNullableInt32();

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.properties = ClientProperties.deserializeCore(reader); if (count == 1) return value;
            value.largeThreshold = reader.readNullableInt32(); if (count == 2) return value;
            value.shardId = reader.readInt32(); if (count == 3) return value;
            value.shardCount = reader.readNullableInt32(); if (count == 4) return value;
            value.presence = Presence.deserializeCore(reader); if (count == 5) return value;
            value.intents = reader.readNullableInt32(); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (Identify | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (Identify | null)[] | null {
        return reader.readArray(reader => Identify.deserializeCore(reader));
    }
}
