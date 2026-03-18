import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { SeparatorSpacingType } from "./SeparatorSpacingType.js";
import { IMessageComponent } from "./IMessageComponent.js";

export class SeparatorMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    divider: boolean;
    spacing: SeparatorSpacingType;

    constructor() {
        this.type = 0;
        this.id = null;
        this.divider = false;
        this.spacing = 0;

    }

    static serialize(value: SeparatorMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: SeparatorMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        writer.writeBoolean(value.divider);
        writer.writeInt32(value.spacing);

    }

    static serializeArray(value: (SeparatorMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (SeparatorMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => SeparatorMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): SeparatorMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): SeparatorMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new SeparatorMessageComponent();
        if (count == 4) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.divider = reader.readBoolean();
            value.spacing = reader.readInt32();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.divider = reader.readBoolean(); if (count == 3) return value;
            value.spacing = reader.readInt32(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (SeparatorMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (SeparatorMessageComponent | null)[] | null {
        return reader.readArray(reader => SeparatorMessageComponent.deserializeCore(reader));
    }
}
