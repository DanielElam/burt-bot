import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { TextInputStyle } from "./TextInputStyle.js";
import { IMessageComponent } from "./IMessageComponent.js";

export class TextInputMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    customId: string | null;
    style: TextInputStyle;
    label: string | null;
    minLength: number | null;
    maxLength: number | null;
    required: boolean;
    value: string | null;
    placeholder: string | null;

    constructor() {
        this.type = 0;
        this.id = null;
        this.customId = null;
        this.style = 0;
        this.label = null;
        this.minLength = null;
        this.maxLength = null;
        this.required = false;
        this.value = null;
        this.placeholder = null;

    }

    static serialize(value: TextInputMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: TextInputMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(10);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        writer.writeString(value.customId);
        writer.writeInt32(value.style);
        writer.writeString(value.label);
        writer.writeNullableInt32(value.minLength);
        writer.writeNullableInt32(value.maxLength);
        writer.writeBoolean(value.required);
        writer.writeString(value.value);
        writer.writeString(value.placeholder);

    }

    static serializeArray(value: (TextInputMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (TextInputMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => TextInputMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): TextInputMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): TextInputMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new TextInputMessageComponent();
        if (count == 10) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.customId = reader.readString();
            value.style = reader.readInt32();
            value.label = reader.readString();
            value.minLength = reader.readNullableInt32();
            value.maxLength = reader.readNullableInt32();
            value.required = reader.readBoolean();
            value.value = reader.readString();
            value.placeholder = reader.readString();

        }
        else if (count > 10) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.customId = reader.readString(); if (count == 3) return value;
            value.style = reader.readInt32(); if (count == 4) return value;
            value.label = reader.readString(); if (count == 5) return value;
            value.minLength = reader.readNullableInt32(); if (count == 6) return value;
            value.maxLength = reader.readNullableInt32(); if (count == 7) return value;
            value.required = reader.readBoolean(); if (count == 8) return value;
            value.value = reader.readString(); if (count == 9) return value;
            value.placeholder = reader.readString(); if (count == 10) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (TextInputMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (TextInputMessageComponent | null)[] | null {
        return reader.readArray(reader => TextInputMessageComponent.deserializeCore(reader));
    }
}
