import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VcClientConnect {
    userIds: (string | null)[] | null;

    constructor() {
        this.userIds = null;

    }

    static serialize(value: VcClientConnect | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcClientConnect | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeArray(value.userIds, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (VcClientConnect | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcClientConnect | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcClientConnect.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcClientConnect | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcClientConnect | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcClientConnect();
        if (count == 1) {
            value.userIds = reader.readArray(reader => reader.readString());

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.userIds = reader.readArray(reader => reader.readString()); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcClientConnect | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcClientConnect | null)[] | null {
        return reader.readArray(reader => VcClientConnect.deserializeCore(reader));
    }
}
