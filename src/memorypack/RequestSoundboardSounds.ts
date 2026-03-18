import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class RequestSoundboardSounds {
    clanIds: (string | null)[] | null;

    constructor() {
        this.clanIds = null;

    }

    static serialize(value: RequestSoundboardSounds | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: RequestSoundboardSounds | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeArray(value.clanIds, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (RequestSoundboardSounds | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (RequestSoundboardSounds | null)[] | null): void {
        writer.writeArray(value, (writer, x) => RequestSoundboardSounds.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): RequestSoundboardSounds | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): RequestSoundboardSounds | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new RequestSoundboardSounds();
        if (count == 1) {
            value.clanIds = reader.readArray(reader => reader.readString());

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanIds = reader.readArray(reader => reader.readString()); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (RequestSoundboardSounds | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (RequestSoundboardSounds | null)[] | null {
        return reader.readArray(reader => RequestSoundboardSounds.deserializeCore(reader));
    }
}
