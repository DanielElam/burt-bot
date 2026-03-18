import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class UpdatePlaceSubscriptions implements IGatewayEvent {
    placeIds: (string | null)[] | null;

    constructor() {
        this.placeIds = null;

    }

    static serialize(value: UpdatePlaceSubscriptions | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UpdatePlaceSubscriptions | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeArray(value.placeIds, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (UpdatePlaceSubscriptions | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UpdatePlaceSubscriptions | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UpdatePlaceSubscriptions.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UpdatePlaceSubscriptions | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UpdatePlaceSubscriptions | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UpdatePlaceSubscriptions();
        if (count == 1) {
            value.placeIds = reader.readArray(reader => reader.readString());

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.placeIds = reader.readArray(reader => reader.readString()); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UpdatePlaceSubscriptions | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UpdatePlaceSubscriptions | null)[] | null {
        return reader.readArray(reader => UpdatePlaceSubscriptions.deserializeCore(reader));
    }
}
