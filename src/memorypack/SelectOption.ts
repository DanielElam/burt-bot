import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { EmoteView } from "./EmoteView.js";

export class SelectOption {
    label: string | null;
    value: string | null;
    description: string | null;
    emoji: EmoteView | null;
    default: boolean;

    constructor() {
        this.label = null;
        this.value = null;
        this.description = null;
        this.emoji = null;
        this.default = false;

    }

    static serialize(value: SelectOption | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: SelectOption | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.label);
        writer.writeString(value.value);
        writer.writeString(value.description);
        EmoteView.serializeCore(writer, value.emoji);
        writer.writeBoolean(value.default);

    }

    static serializeArray(value: (SelectOption | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (SelectOption | null)[] | null): void {
        writer.writeArray(value, (writer, x) => SelectOption.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): SelectOption | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): SelectOption | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new SelectOption();
        if (count == 5) {
            value.label = reader.readString();
            value.value = reader.readString();
            value.description = reader.readString();
            value.emoji = EmoteView.deserializeCore(reader);
            value.default = reader.readBoolean();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.label = reader.readString(); if (count == 1) return value;
            value.value = reader.readString(); if (count == 2) return value;
            value.description = reader.readString(); if (count == 3) return value;
            value.emoji = EmoteView.deserializeCore(reader); if (count == 4) return value;
            value.default = reader.readBoolean(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (SelectOption | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (SelectOption | null)[] | null {
        return reader.readArray(reader => SelectOption.deserializeCore(reader));
    }
}
