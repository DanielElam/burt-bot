import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class LoungePresenceUpdate implements IGatewayEvent {
    clanId: string | null;
    channelId: string | null;

    constructor() {
        this.clanId = null;
        this.channelId = null;

    }

    static serialize(value: LoungePresenceUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: LoungePresenceUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);

    }

    static serializeArray(value: (LoungePresenceUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (LoungePresenceUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => LoungePresenceUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): LoungePresenceUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): LoungePresenceUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new LoungePresenceUpdate();
        if (count == 2) {
            value.clanId = reader.readString();
            value.channelId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (LoungePresenceUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (LoungePresenceUpdate | null)[] | null {
        return reader.readArray(reader => LoungePresenceUpdate.deserializeCore(reader));
    }
}
