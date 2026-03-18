import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ChannelView } from "./ChannelView.js";
import { MessageView } from "./MessageView.js";

export class ForumPostCreated implements IGatewayEvent {
    post: ChannelView | null;
    starterMessage: MessageView | null;

    constructor() {
        this.post = null;
        this.starterMessage = null;

    }

    static serialize(value: ForumPostCreated | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ForumPostCreated | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        ChannelView.serializeCore(writer, value.post);
        MessageView.serializeCore(writer, value.starterMessage);

    }

    static serializeArray(value: (ForumPostCreated | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ForumPostCreated | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ForumPostCreated.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ForumPostCreated | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ForumPostCreated | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ForumPostCreated();
        if (count == 2) {
            value.post = ChannelView.deserializeCore(reader);
            value.starterMessage = MessageView.deserializeCore(reader);

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.post = ChannelView.deserializeCore(reader); if (count == 1) return value;
            value.starterMessage = MessageView.deserializeCore(reader); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ForumPostCreated | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ForumPostCreated | null)[] | null {
        return reader.readArray(reader => ForumPostCreated.deserializeCore(reader));
    }
}
