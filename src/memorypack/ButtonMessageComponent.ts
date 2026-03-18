import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { ButtonStyle } from "./ButtonStyle.js";
import { IMessageComponent } from "./IMessageComponent.js";
import { EmoteView } from "./EmoteView.js";

export class ButtonMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    style: ButtonStyle;
    label: string | null;
    emote: EmoteView | null;
    customId: string | null;
    skuId: string | null;
    url: string | null;
    disabled: boolean;

    constructor() {
        this.type = 0;
        this.id = null;
        this.style = 0;
        this.label = null;
        this.emote = null;
        this.customId = null;
        this.skuId = null;
        this.url = null;
        this.disabled = false;

    }

    static serialize(value: ButtonMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ButtonMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(9);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        writer.writeInt32(value.style);
        writer.writeString(value.label);
        EmoteView.serializeCore(writer, value.emote);
        writer.writeString(value.customId);
        writer.writeString(value.skuId);
        writer.writeString(value.url);
        writer.writeBoolean(value.disabled);

    }

    static serializeArray(value: (ButtonMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ButtonMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ButtonMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ButtonMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ButtonMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ButtonMessageComponent();
        if (count == 9) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.style = reader.readInt32();
            value.label = reader.readString();
            value.emote = EmoteView.deserializeCore(reader);
            value.customId = reader.readString();
            value.skuId = reader.readString();
            value.url = reader.readString();
            value.disabled = reader.readBoolean();

        }
        else if (count > 9) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.style = reader.readInt32(); if (count == 3) return value;
            value.label = reader.readString(); if (count == 4) return value;
            value.emote = EmoteView.deserializeCore(reader); if (count == 5) return value;
            value.customId = reader.readString(); if (count == 6) return value;
            value.skuId = reader.readString(); if (count == 7) return value;
            value.url = reader.readString(); if (count == 8) return value;
            value.disabled = reader.readBoolean(); if (count == 9) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ButtonMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ButtonMessageComponent | null)[] | null {
        return reader.readArray(reader => ButtonMessageComponent.deserializeCore(reader));
    }
}
