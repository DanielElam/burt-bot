import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { EmoteView } from "./EmoteView.js";

export class ReactionView {
    count: number;
    burstCount: number;
    emote: EmoteView | null;
    meReacted: boolean;

    constructor() {
        this.count = 0;
        this.burstCount = 0;
        this.emote = null;
        this.meReacted = false;

    }

    static serialize(value: ReactionView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ReactionView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeInt32(value.count);
        writer.writeInt32(value.burstCount);
        EmoteView.serializeCore(writer, value.emote);
        writer.writeBoolean(value.meReacted);

    }

    static serializeArray(value: (ReactionView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ReactionView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ReactionView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ReactionView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ReactionView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ReactionView();
        if (count == 4) {
            value.count = reader.readInt32();
            value.burstCount = reader.readInt32();
            value.emote = EmoteView.deserializeCore(reader);
            value.meReacted = reader.readBoolean();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.count = reader.readInt32(); if (count == 1) return value;
            value.burstCount = reader.readInt32(); if (count == 2) return value;
            value.emote = EmoteView.deserializeCore(reader); if (count == 3) return value;
            value.meReacted = reader.readBoolean(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ReactionView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ReactionView | null)[] | null {
        return reader.readArray(reader => ReactionView.deserializeCore(reader));
    }
}
