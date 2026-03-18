import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ContentScanMetadata } from "./ContentScanMetadata.js";

export class UnfurledMediaItem {
    url: string | null;
    proxyUrl: string | null;
    height: number | null;
    width: number | null;
    flags: number | null;
    contentType: string | null;
    contentScanMetadata: ContentScanMetadata | null;
    placeholderVersion: number | null;
    placeholder: string | null;
    loadingState: number | null;
    attachmentId: string | null;

    constructor() {
        this.url = null;
        this.proxyUrl = null;
        this.height = null;
        this.width = null;
        this.flags = null;
        this.contentType = null;
        this.contentScanMetadata = null;
        this.placeholderVersion = null;
        this.placeholder = null;
        this.loadingState = null;
        this.attachmentId = null;

    }

    static serialize(value: UnfurledMediaItem | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UnfurledMediaItem | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(11);
        writer.writeString(value.url);
        writer.writeString(value.proxyUrl);
        writer.writeNullableInt32(value.height);
        writer.writeNullableInt32(value.width);
        writer.writeNullableInt32(value.flags);
        writer.writeString(value.contentType);
        ContentScanMetadata.serializeCore(writer, value.contentScanMetadata);
        writer.writeNullableInt32(value.placeholderVersion);
        writer.writeString(value.placeholder);
        writer.writeNullableInt32(value.loadingState);
        writer.writeString(value.attachmentId);

    }

    static serializeArray(value: (UnfurledMediaItem | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UnfurledMediaItem | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UnfurledMediaItem.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UnfurledMediaItem | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UnfurledMediaItem | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UnfurledMediaItem();
        if (count == 11) {
            value.url = reader.readString();
            value.proxyUrl = reader.readString();
            value.height = reader.readNullableInt32();
            value.width = reader.readNullableInt32();
            value.flags = reader.readNullableInt32();
            value.contentType = reader.readString();
            value.contentScanMetadata = ContentScanMetadata.deserializeCore(reader);
            value.placeholderVersion = reader.readNullableInt32();
            value.placeholder = reader.readString();
            value.loadingState = reader.readNullableInt32();
            value.attachmentId = reader.readString();

        }
        else if (count > 11) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.url = reader.readString(); if (count == 1) return value;
            value.proxyUrl = reader.readString(); if (count == 2) return value;
            value.height = reader.readNullableInt32(); if (count == 3) return value;
            value.width = reader.readNullableInt32(); if (count == 4) return value;
            value.flags = reader.readNullableInt32(); if (count == 5) return value;
            value.contentType = reader.readString(); if (count == 6) return value;
            value.contentScanMetadata = ContentScanMetadata.deserializeCore(reader); if (count == 7) return value;
            value.placeholderVersion = reader.readNullableInt32(); if (count == 8) return value;
            value.placeholder = reader.readString(); if (count == 9) return value;
            value.loadingState = reader.readNullableInt32(); if (count == 10) return value;
            value.attachmentId = reader.readString(); if (count == 11) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UnfurledMediaItem | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UnfurledMediaItem | null)[] | null {
        return reader.readArray(reader => UnfurledMediaItem.deserializeCore(reader));
    }
}
