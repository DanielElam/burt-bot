import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { IMessageComponent } from "./IMessageComponent.js";

export class ContainerMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    components: (IMessageComponent | null)[] | null;
    accentColour: number | null;
    spoiler: boolean;

    constructor() {
        this.type = 0;
        this.id = null;
        this.components = null;
        this.accentColour = null;
        this.spoiler = false;

    }

    static serialize(value: ContainerMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ContainerMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        writer.writeArray(value.components, (writer, x) => IMessageComponent.serializeCore(writer, x));
        writer.writeNullableInt32(value.accentColour);
        writer.writeBoolean(value.spoiler);

    }

    static serializeArray(value: (ContainerMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ContainerMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ContainerMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ContainerMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ContainerMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ContainerMessageComponent();
        if (count == 5) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.components = reader.readArray(reader => IMessageComponent.deserializeCore(reader));
            value.accentColour = reader.readNullableInt32();
            value.spoiler = reader.readBoolean();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.components = reader.readArray(reader => IMessageComponent.deserializeCore(reader)); if (count == 3) return value;
            value.accentColour = reader.readNullableInt32(); if (count == 4) return value;
            value.spoiler = reader.readBoolean(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ContainerMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ContainerMessageComponent | null)[] | null {
        return reader.readArray(reader => ContainerMessageComponent.deserializeCore(reader));
    }
}
