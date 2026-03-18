import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { IMessageComponent } from "./IMessageComponent.js";
import { UnfurledMediaItem } from "./UnfurledMediaItem.js";

export class FileMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    file: UnfurledMediaItem | null;
    spoiler: boolean;
    name: string | null;
    size: number | null;

    constructor() {
        this.type = 0;
        this.id = null;
        this.file = null;
        this.spoiler = false;
        this.name = null;
        this.size = null;

    }

    static serialize(value: FileMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: FileMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        UnfurledMediaItem.serializeCore(writer, value.file);
        writer.writeBoolean(value.spoiler);
        writer.writeString(value.name);
        writer.writeNullableInt32(value.size);

    }

    static serializeArray(value: (FileMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (FileMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => FileMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): FileMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): FileMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new FileMessageComponent();
        if (count == 6) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.file = UnfurledMediaItem.deserializeCore(reader);
            value.spoiler = reader.readBoolean();
            value.name = reader.readString();
            value.size = reader.readNullableInt32();

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.file = UnfurledMediaItem.deserializeCore(reader); if (count == 3) return value;
            value.spoiler = reader.readBoolean(); if (count == 4) return value;
            value.name = reader.readString(); if (count == 5) return value;
            value.size = reader.readNullableInt32(); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (FileMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (FileMessageComponent | null)[] | null {
        return reader.readArray(reader => FileMessageComponent.deserializeCore(reader));
    }
}
