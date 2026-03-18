import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PrimHubMessage } from "./PrimHubMessage.js";

export class PrimHubCloseMessage implements PrimHubMessage {
    error: string | null;
    allowReconnect: boolean;

    constructor() {
        this.error = null;
        this.allowReconnect = false;

    }

    static serialize(value: PrimHubCloseMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubCloseMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.error);
        writer.writeBoolean(value.allowReconnect);

    }

    static serializeArray(value: (PrimHubCloseMessage | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrimHubCloseMessage | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubCloseMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubCloseMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubCloseMessage | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrimHubCloseMessage();
        if (count == 2) {
            value.error = reader.readString();
            value.allowReconnect = reader.readBoolean();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.error = reader.readString(); if (count == 1) return value;
            value.allowReconnect = reader.readBoolean(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PrimHubCloseMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubCloseMessage | null)[] | null {
        return reader.readArray(reader => PrimHubCloseMessage.deserializeCore(reader));
    }
}
