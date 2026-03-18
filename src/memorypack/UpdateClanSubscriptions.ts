import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ClanSubscription } from "./ClanSubscription.js";

export class UpdateClanSubscriptions implements IGatewayEvent {
    subscriptions: Map<string | null, ClanSubscription | null> | null;

    constructor() {
        this.subscriptions = null;

    }

    static serialize(value: UpdateClanSubscriptions | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UpdateClanSubscriptions | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeMap(value.subscriptions, (writer, x) => writer.writeString(x), (writer, x) => ClanSubscription.serializeCore(writer, x));

    }

    static serializeArray(value: (UpdateClanSubscriptions | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UpdateClanSubscriptions | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UpdateClanSubscriptions.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UpdateClanSubscriptions | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UpdateClanSubscriptions | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UpdateClanSubscriptions();
        if (count == 1) {
            value.subscriptions = reader.readMap(reader => reader.readString(), reader => ClanSubscription.deserializeCore(reader));

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.subscriptions = reader.readMap(reader => reader.readString(), reader => ClanSubscription.deserializeCore(reader)); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UpdateClanSubscriptions | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UpdateClanSubscriptions | null)[] | null {
        return reader.readArray(reader => UpdateClanSubscriptions.deserializeCore(reader));
    }
}
