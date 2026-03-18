import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ImageCrop {
    x: number;
    y: number;
    width: number;
    height: number;
    naturalWidth: number;
    naturalHeight: number;

    constructor() {
        this.x = 0;
        this.y = 0;
        this.width = 0;
        this.height = 0;
        this.naturalWidth = 0;
        this.naturalHeight = 0;

    }

    static serialize(value: ImageCrop | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ImageCrop | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeFloat64(value.x);
        writer.writeFloat64(value.y);
        writer.writeFloat64(value.width);
        writer.writeFloat64(value.height);
        writer.writeFloat64(value.naturalWidth);
        writer.writeFloat64(value.naturalHeight);

    }

    static serializeArray(value: (ImageCrop | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ImageCrop | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ImageCrop.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ImageCrop | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ImageCrop | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ImageCrop();
        if (count == 6) {
            value.x = reader.readFloat64();
            value.y = reader.readFloat64();
            value.width = reader.readFloat64();
            value.height = reader.readFloat64();
            value.naturalWidth = reader.readFloat64();
            value.naturalHeight = reader.readFloat64();

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.x = reader.readFloat64(); if (count == 1) return value;
            value.y = reader.readFloat64(); if (count == 2) return value;
            value.width = reader.readFloat64(); if (count == 3) return value;
            value.height = reader.readFloat64(); if (count == 4) return value;
            value.naturalWidth = reader.readFloat64(); if (count == 5) return value;
            value.naturalHeight = reader.readFloat64(); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ImageCrop | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ImageCrop | null)[] | null {
        return reader.readArray(reader => ImageCrop.deserializeCore(reader));
    }
}
