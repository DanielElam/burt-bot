import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MessageAttachmentView {
    assetId: string | null;
    fileName: string | null;
    title: string | null;
    description: string | null;
    contentType: string | null;
    size: number;
    url: string | null;
    proxyUrl: string | null;
    height: number | null;
    width: number | null;
    ephemeral: boolean | null;
    durationSecs: number | null;
    waveform: string | null;
    flags: number | null;

    constructor() {
        this.assetId = null;
        this.fileName = null;
        this.title = null;
        this.description = null;
        this.contentType = null;
        this.size = 0;
        this.url = null;
        this.proxyUrl = null;
        this.height = null;
        this.width = null;
        this.ephemeral = null;
        this.durationSecs = null;
        this.waveform = null;
        this.flags = null;

    }

    static serialize(value: MessageAttachmentView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageAttachmentView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(14);
        writer.writeString(value.assetId);
        writer.writeString(value.fileName);
        writer.writeString(value.title);
        writer.writeString(value.description);
        writer.writeString(value.contentType);
        writer.writeInt32(value.size);
        writer.writeString(value.url);
        writer.writeString(value.proxyUrl);
        writer.writeNullableInt32(value.height);
        writer.writeNullableInt32(value.width);
        writer.writeNullableBoolean(value.ephemeral);
        writer.writeNullableFloat32(value.durationSecs);
        writer.writeString(value.waveform);
        writer.writeNullableInt32(value.flags);

    }

    static serializeArray(value: (MessageAttachmentView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageAttachmentView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageAttachmentView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageAttachmentView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageAttachmentView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageAttachmentView();
        if (count == 14) {
            value.assetId = reader.readString();
            value.fileName = reader.readString();
            value.title = reader.readString();
            value.description = reader.readString();
            value.contentType = reader.readString();
            value.size = reader.readInt32();
            value.url = reader.readString();
            value.proxyUrl = reader.readString();
            value.height = reader.readNullableInt32();
            value.width = reader.readNullableInt32();
            value.ephemeral = reader.readNullableBoolean();
            value.durationSecs = reader.readNullableFloat32();
            value.waveform = reader.readString();
            value.flags = reader.readNullableInt32();

        }
        else if (count > 14) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.assetId = reader.readString(); if (count == 1) return value;
            value.fileName = reader.readString(); if (count == 2) return value;
            value.title = reader.readString(); if (count == 3) return value;
            value.description = reader.readString(); if (count == 4) return value;
            value.contentType = reader.readString(); if (count == 5) return value;
            value.size = reader.readInt32(); if (count == 6) return value;
            value.url = reader.readString(); if (count == 7) return value;
            value.proxyUrl = reader.readString(); if (count == 8) return value;
            value.height = reader.readNullableInt32(); if (count == 9) return value;
            value.width = reader.readNullableInt32(); if (count == 10) return value;
            value.ephemeral = reader.readNullableBoolean(); if (count == 11) return value;
            value.durationSecs = reader.readNullableFloat32(); if (count == 12) return value;
            value.waveform = reader.readString(); if (count == 13) return value;
            value.flags = reader.readNullableInt32(); if (count == 14) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageAttachmentView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageAttachmentView | null)[] | null {
        return reader.readArray(reader => MessageAttachmentView.deserializeCore(reader));
    }
}
