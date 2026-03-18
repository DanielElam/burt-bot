import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { IMessageComponent } from "./IMessageComponent.js";
import { DefaultSelectValue } from "./DefaultSelectValue.js";

export class MentionableSelectMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    customId: string | null;
    placeholder: string | null;
    defaultValues: (DefaultSelectValue | null)[] | null;
    minValues: number;
    maxValues: number;
    disabled: boolean;

    constructor() {
        this.type = 0;
        this.id = null;
        this.customId = null;
        this.placeholder = null;
        this.defaultValues = null;
        this.minValues = 0;
        this.maxValues = 0;
        this.disabled = false;

    }

    static serialize(value: MentionableSelectMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MentionableSelectMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(8);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        writer.writeString(value.customId);
        writer.writeString(value.placeholder);
        writer.writeArray(value.defaultValues, (writer, x) => DefaultSelectValue.serializeCore(writer, x));
        writer.writeInt32(value.minValues);
        writer.writeInt32(value.maxValues);
        writer.writeBoolean(value.disabled);

    }

    static serializeArray(value: (MentionableSelectMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MentionableSelectMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MentionableSelectMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MentionableSelectMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MentionableSelectMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MentionableSelectMessageComponent();
        if (count == 8) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.customId = reader.readString();
            value.placeholder = reader.readString();
            value.defaultValues = reader.readArray(reader => DefaultSelectValue.deserializeCore(reader));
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
            value.placeholder = reader.readString(); if (count == 4) return value;
            value.defaultValues = reader.readArray(reader => DefaultSelectValue.deserializeCore(reader)); if (count == 5) return value;
            value.minValues = reader.readInt32(); if (count == 6) return value;
            value.maxValues = reader.readInt32(); if (count == 7) return value;
            value.disabled = reader.readBoolean(); if (count == 8) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MentionableSelectMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MentionableSelectMessageComponent | null)[] | null {
        return reader.readArray(reader => MentionableSelectMessageComponent.deserializeCore(reader));
    }
}
