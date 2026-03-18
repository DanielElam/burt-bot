import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { IMessageComponent } from "./IMessageComponent.js";
import { TextDisplayMessageComponent } from "./TextDisplayMessageComponent.js";

export class SectionMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    components: (TextDisplayMessageComponent | null)[] | null;
    accessory: IMessageComponent | null;

    constructor() {
        this.type = 0;
        this.id = null;
        this.components = null;
        this.accessory = null;

    }

    static serialize(value: SectionMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: SectionMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        writer.writeArray(value.components, (writer, x) => TextDisplayMessageComponent.serializeCore(writer, x));
        IMessageComponent.serializeCore(writer, value.accessory);

    }

    static serializeArray(value: (SectionMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (SectionMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => SectionMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): SectionMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): SectionMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new SectionMessageComponent();
        if (count == 4) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.components = reader.readArray(reader => TextDisplayMessageComponent.deserializeCore(reader));
            value.accessory = IMessageComponent.deserializeCore(reader);

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.components = reader.readArray(reader => TextDisplayMessageComponent.deserializeCore(reader)); if (count == 3) return value;
            value.accessory = IMessageComponent.deserializeCore(reader); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (SectionMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (SectionMessageComponent | null)[] | null {
        return reader.readArray(reader => SectionMessageComponent.deserializeCore(reader));
    }
}
