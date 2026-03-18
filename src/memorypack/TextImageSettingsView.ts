import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class TextImageSettingsView {
    imageLinks: boolean | null;
    directUploads: boolean | null;
    embedPreviews: boolean | null;
    showEmoteReactions: boolean | null;

    constructor() {
        this.imageLinks = null;
        this.directUploads = null;
        this.embedPreviews = null;
        this.showEmoteReactions = null;

    }

    static serialize(value: TextImageSettingsView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: TextImageSettingsView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeNullableBoolean(value.imageLinks);
        writer.writeNullableBoolean(value.directUploads);
        writer.writeNullableBoolean(value.embedPreviews);
        writer.writeNullableBoolean(value.showEmoteReactions);

    }

    static serializeArray(value: (TextImageSettingsView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (TextImageSettingsView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => TextImageSettingsView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): TextImageSettingsView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): TextImageSettingsView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new TextImageSettingsView();
        if (count == 4) {
            value.imageLinks = reader.readNullableBoolean();
            value.directUploads = reader.readNullableBoolean();
            value.embedPreviews = reader.readNullableBoolean();
            value.showEmoteReactions = reader.readNullableBoolean();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.imageLinks = reader.readNullableBoolean(); if (count == 1) return value;
            value.directUploads = reader.readNullableBoolean(); if (count == 2) return value;
            value.embedPreviews = reader.readNullableBoolean(); if (count == 3) return value;
            value.showEmoteReactions = reader.readNullableBoolean(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (TextImageSettingsView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (TextImageSettingsView | null)[] | null {
        return reader.readArray(reader => TextImageSettingsView.deserializeCore(reader));
    }
}
