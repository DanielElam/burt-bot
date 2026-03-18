import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { IMessageComponent } from "./IMessageComponent.js";
import { SelectOption } from "./SelectOption.js";

export class StringSelectMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    customId: string | null;
    options: (SelectOption | null)[] | null;
    placeholder: string | null;
    minValues: number;
    maxValues: number;
    disabled: boolean;

    constructor() {
        this.type = 0;
        this.id = null;
        this.customId = null;
        this.options = null;
        this.placeholder = null;
        this.minValues = 0;
        this.maxValues = 0;
        this.disabled = false;

    }

    static serialize(value: StringSelectMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: StringSelectMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(8);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        writer.writeString(value.customId);
        writer.writeArray(value.options, (writer, x) => SelectOption.serializeCore(writer, x));
        writer.writeString(value.placeholder);
        writer.writeInt32(value.minValues);
        writer.writeInt32(value.maxValues);
        writer.writeBoolean(value.disabled);

    }

    static serializeArray(value: (StringSelectMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (StringSelectMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => StringSelectMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): StringSelectMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): StringSelectMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new StringSelectMessageComponent();
        if (count == 8) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.customId = reader.readString();
            value.options = reader.readArray(reader => SelectOption.deserializeCore(reader));
            value.placeholder = reader.readString();
            value.minValues = reader.readInt32();
            value.maxValues = reader.readInt32();
            value.disabled = reader.readBoolean();

        }
        else if (count > 8) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.customId = reader.readString(); if (count == 3) return value;
            value.options = reader.readArray(reader => SelectOption.deserializeCore(reader)); if (count == 4) return value;
            value.placeholder = reader.readString(); if (count == 5) return value;
            value.minValues = reader.readInt32(); if (count == 6) return value;
            value.maxValues = reader.readInt32(); if (count == 7) return value;
            value.disabled = reader.readBoolean(); if (count == 8) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (StringSelectMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (StringSelectMessageComponent | null)[] | null {
        return reader.readArray(reader => StringSelectMessageComponent.deserializeCore(reader));
    }
}
