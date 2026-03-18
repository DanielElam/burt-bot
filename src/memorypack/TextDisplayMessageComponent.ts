import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { IMessageComponent } from "./IMessageComponent.js";

export class TextDisplayMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    content: string | null;

    constructor() {
        this.type = 0;
        this.id = null;
        this.content = null;

    }

    static serialize(value: TextDisplayMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: TextDisplayMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        writer.writeString(value.content);

    }

    static serializeArray(value: (TextDisplayMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (TextDisplayMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => TextDisplayMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): TextDisplayMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): TextDisplayMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new TextDisplayMessageComponent();
        if (count == 3) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.content = reader.readString();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.content = reader.readString(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (TextDisplayMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (TextDisplayMessageComponent | null)[] | null {
        return reader.readArray(reader => TextDisplayMessageComponent.deserializeCore(reader));
    }
}
