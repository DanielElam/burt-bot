import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";
import { IMessageComponent } from "./IMessageComponent.js";

export class ActionRowMessageComponent implements IMessageComponent {
    type: MessageComponentType;
    id: number | null;
    components: (IMessageComponent | null)[] | null;

    constructor() {
        this.type = 0;
        this.id = null;
        this.components = null;

    }

    static serialize(value: ActionRowMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ActionRowMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeInt32(value.type);
        writer.writeNullableInt32(value.id);
        writer.writeArray(value.components, (writer, x) => IMessageComponent.serializeCore(writer, x));

    }

    static serializeArray(value: (ActionRowMessageComponent | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ActionRowMessageComponent | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ActionRowMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ActionRowMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ActionRowMessageComponent | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ActionRowMessageComponent();
        if (count == 3) {
            value.type = reader.readInt32();
            value.id = reader.readNullableInt32();
            value.components = reader.readArray(reader => IMessageComponent.deserializeCore(reader));

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.id = reader.readNullableInt32(); if (count == 2) return value;
            value.components = reader.readArray(reader => IMessageComponent.deserializeCore(reader)); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ActionRowMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ActionRowMessageComponent | null)[] | null {
        return reader.readArray(reader => ActionRowMessageComponent.deserializeCore(reader));
    }
}
