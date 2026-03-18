import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ClanListEntryView } from "./ClanListEntryView.js";

export class ModifyClanListOrder implements IGatewayEvent {
    entries: (ClanListEntryView | null)[] | null;

    constructor() {
        this.entries = null;

    }

    static serialize(value: ModifyClanListOrder | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ModifyClanListOrder | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeArray(value.entries, (writer, x) => ClanListEntryView.serializeCore(writer, x));

    }

    static serializeArray(value: (ModifyClanListOrder | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ModifyClanListOrder | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ModifyClanListOrder.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ModifyClanListOrder | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ModifyClanListOrder | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ModifyClanListOrder();
        if (count == 1) {
            value.entries = reader.readArray(reader => ClanListEntryView.deserializeCore(reader));

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.entries = reader.readArray(reader => ClanListEntryView.deserializeCore(reader)); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ModifyClanListOrder | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ModifyClanListOrder | null)[] | null {
        return reader.readArray(reader => ModifyClanListOrder.deserializeCore(reader));
    }
}
