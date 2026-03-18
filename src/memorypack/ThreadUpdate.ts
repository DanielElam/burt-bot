import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ChannelView } from "./ChannelView.js";

export class ThreadUpdate implements IGatewayEvent {
    thread: ChannelView | null;

    constructor() {
        this.thread = null;

    }

    static serialize(value: ThreadUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ThreadUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        ChannelView.serializeCore(writer, value.thread);

    }

    static serializeArray(value: (ThreadUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ThreadUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ThreadUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ThreadUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ThreadUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ThreadUpdate();
        if (count == 1) {
            value.thread = ChannelView.deserializeCore(reader);

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.thread = ChannelView.deserializeCore(reader); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ThreadUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ThreadUpdate | null)[] | null {
        return reader.readArray(reader => ThreadUpdate.deserializeCore(reader));
    }
}
