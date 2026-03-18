import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { UserView } from "./UserView.js";

export class MessageSoundboardSoundView {
    soundboardSoundId: string | null;
    name: string | null;
    volume: number;
    emoteId: string | null;
    emoteName: string | null;
    clanId: string | null;
    available: boolean;
    creator: UserView | null;
    creatorId: string | null;

    constructor() {
        this.soundboardSoundId = null;
        this.name = null;
        this.volume = 0;
        this.emoteId = null;
        this.emoteName = null;
        this.clanId = null;
        this.available = false;
        this.creator = null;
        this.creatorId = null;

    }

    static serialize(value: MessageSoundboardSoundView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageSoundboardSoundView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(9);
        writer.writeString(value.soundboardSoundId);
        writer.writeString(value.name);
        writer.writeFloat32(value.volume);
        writer.writeString(value.emoteId);
        writer.writeString(value.emoteName);
        writer.writeString(value.clanId);
        writer.writeBoolean(value.available);
        UserView.serializeCore(writer, value.creator);
        writer.writeString(value.creatorId);

    }

    static serializeArray(value: (MessageSoundboardSoundView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageSoundboardSoundView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageSoundboardSoundView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageSoundboardSoundView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageSoundboardSoundView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageSoundboardSoundView();
        if (count == 9) {
            value.soundboardSoundId = reader.readString();
            value.name = reader.readString();
            value.volume = reader.readFloat32();
            value.emoteId = reader.readString();
            value.emoteName = reader.readString();
            value.clanId = reader.readString();
            value.available = reader.readBoolean();
            value.creator = UserView.deserializeCore(reader);
            value.creatorId = reader.readString();

        }
        else if (count > 9) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.soundboardSoundId = reader.readString(); if (count == 1) return value;
            value.name = reader.readString(); if (count == 2) return value;
            value.volume = reader.readFloat32(); if (count == 3) return value;
            value.emoteId = reader.readString(); if (count == 4) return value;
            value.emoteName = reader.readString(); if (count == 5) return value;
            value.clanId = reader.readString(); if (count == 6) return value;
            value.available = reader.readBoolean(); if (count == 7) return value;
            value.creator = UserView.deserializeCore(reader); if (count == 8) return value;
            value.creatorId = reader.readString(); if (count == 9) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageSoundboardSoundView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageSoundboardSoundView | null)[] | null {
        return reader.readArray(reader => MessageSoundboardSoundView.deserializeCore(reader));
    }
}
