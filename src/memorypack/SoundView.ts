import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { UserView } from "./UserView.js";

export class SoundView {
    name: string | null;
    soundId: string | null;
    volume: number;
    emoteId: string | null;
    emojiUnicode: string | null;
    clanId: string | null;
    available: boolean;
    user: UserView | null;

    constructor() {
        this.name = null;
        this.soundId = null;
        this.volume = 0;
        this.emoteId = null;
        this.emojiUnicode = null;
        this.clanId = null;
        this.available = false;
        this.user = null;

    }

    static serialize(value: SoundView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: SoundView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(8);
        writer.writeString(value.name);
        writer.writeString(value.soundId);
        writer.writeFloat32(value.volume);
        writer.writeString(value.emoteId);
        writer.writeString(value.emojiUnicode);
        writer.writeString(value.clanId);
        writer.writeBoolean(value.available);
        UserView.serializeCore(writer, value.user);

    }

    static serializeArray(value: (SoundView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (SoundView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => SoundView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): SoundView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): SoundView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new SoundView();
        if (count == 8) {
            value.name = reader.readString();
            value.soundId = reader.readString();
            value.volume = reader.readFloat32();
            value.emoteId = reader.readString();
            value.emojiUnicode = reader.readString();
            value.clanId = reader.readString();
            value.available = reader.readBoolean();
            value.user = UserView.deserializeCore(reader);

        }
        else if (count > 8) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.name = reader.readString(); if (count == 1) return value;
            value.soundId = reader.readString(); if (count == 2) return value;
            value.volume = reader.readFloat32(); if (count == 3) return value;
            value.emoteId = reader.readString(); if (count == 4) return value;
            value.emojiUnicode = reader.readString(); if (count == 5) return value;
            value.clanId = reader.readString(); if (count == 6) return value;
            value.available = reader.readBoolean(); if (count == 7) return value;
            value.user = UserView.deserializeCore(reader); if (count == 8) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (SoundView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (SoundView | null)[] | null {
        return reader.readArray(reader => SoundView.deserializeCore(reader));
    }
}
