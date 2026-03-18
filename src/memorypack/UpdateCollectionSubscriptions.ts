import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class UpdateCollectionSubscriptions implements IGatewayEvent {
    subscribeIds: (string | null)[] | null;
    unsubscribeIds: (string | null)[] | null;

    constructor() {
        this.subscribeIds = null;
        this.unsubscribeIds = null;

    }

    static serialize(value: UpdateCollectionSubscriptions | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UpdateCollectionSubscriptions | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeArray(value.subscribeIds, (writer, x) => writer.writeString(x));
        writer.writeArray(value.unsubscribeIds, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (UpdateCollectionSubscriptions | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UpdateCollectionSubscriptions | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UpdateCollectionSubscriptions.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UpdateCollectionSubscriptions | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UpdateCollectionSubscriptions | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UpdateCollectionSubscriptions();
        if (count == 2) {
            value.subscribeIds = reader.readArray(reader => reader.readString());
            value.unsubscribeIds = reader.readArray(reader => reader.readString());

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.subscribeIds = reader.readArray(reader => reader.readString()); if (count == 1) return value;
            value.unsubscribeIds = reader.readArray(reader => reader.readString()); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UpdateCollectionSubscriptions | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UpdateCollectionSubscriptions | null)[] | null {
        return reader.readArray(reader => UpdateCollectionSubscriptions.deserializeCore(reader));
    }
}
