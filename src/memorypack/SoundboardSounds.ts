import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { SoundboardSound } from "./SoundboardSound.js";

export class SoundboardSounds {
    clanId: string | null;
    soundboardSounds: (SoundboardSound | null)[] | null;

    constructor() {
        this.clanId = null;
        this.soundboardSounds = null;

    }

    static serialize(value: SoundboardSounds | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: SoundboardSounds | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.clanId);
        writer.writeArray(value.soundboardSounds, (writer, x) => SoundboardSound.serializeCore(writer, x));

    }

    static serializeArray(value: (SoundboardSounds | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (SoundboardSounds | null)[] | null): void {
        writer.writeArray(value, (writer, x) => SoundboardSounds.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): SoundboardSounds | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): SoundboardSounds | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new SoundboardSounds();
        if (count == 2) {
            value.clanId = reader.readString();
            value.soundboardSounds = reader.readArray(reader => SoundboardSound.deserializeCore(reader));

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.soundboardSounds = reader.readArray(reader => SoundboardSound.deserializeCore(reader)); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (SoundboardSounds | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (SoundboardSounds | null)[] | null {
        return reader.readArray(reader => SoundboardSounds.deserializeCore(reader));
    }
}
