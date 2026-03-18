import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { EmoteView } from "./EmoteView.js";
import { MessageSoundboardSoundView } from "./MessageSoundboardSoundView.js";

export class MessageGiftInfoView {
    emote: EmoteView | null;
    sound: MessageSoundboardSoundView | null;

    constructor() {
        this.emote = null;
        this.sound = null;

    }

    static serialize(value: MessageGiftInfoView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageGiftInfoView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        EmoteView.serializeCore(writer, value.emote);
        MessageSoundboardSoundView.serializeCore(writer, value.sound);

    }

    static serializeArray(value: (MessageGiftInfoView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageGiftInfoView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageGiftInfoView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageGiftInfoView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageGiftInfoView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageGiftInfoView();
        if (count == 2) {
            value.emote = EmoteView.deserializeCore(reader);
            value.sound = MessageSoundboardSoundView.deserializeCore(reader);

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.emote = EmoteView.deserializeCore(reader); if (count == 1) return value;
            value.sound = MessageSoundboardSoundView.deserializeCore(reader); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageGiftInfoView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageGiftInfoView | null)[] | null {
        return reader.readArray(reader => MessageGiftInfoView.deserializeCore(reader));
    }
}
