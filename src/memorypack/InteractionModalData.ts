import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class InteractionModalData {
    interactionId: string | null;
    title: string | null;
    customId: string | null;
    componentsJson: string | null;
    applicationId: string | null;

    constructor() {
        this.interactionId = null;
        this.title = null;
        this.customId = null;
        this.componentsJson = null;
        this.applicationId = null;

    }

    static serialize(value: InteractionModalData | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: InteractionModalData | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeString(value.interactionId);
        writer.writeString(value.title);
        writer.writeString(value.customId);
        writer.writeString(value.componentsJson);
        writer.writeString(value.applicationId);

    }

    static serializeArray(value: (InteractionModalData | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (InteractionModalData | null)[] | null): void {
        writer.writeArray(value, (writer, x) => InteractionModalData.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): InteractionModalData | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): InteractionModalData | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new InteractionModalData();
        if (count == 5) {
            value.interactionId = reader.readString();
            value.title = reader.readString();
            value.customId = reader.readString();
            value.componentsJson = reader.readString();
            value.applicationId = reader.readString();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.interactionId = reader.readString(); if (count == 1) return value;
            value.title = reader.readString(); if (count == 2) return value;
            value.customId = reader.readString(); if (count == 3) return value;
            value.componentsJson = reader.readString(); if (count == 4) return value;
            value.applicationId = reader.readString(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (InteractionModalData | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (InteractionModalData | null)[] | null {
        return reader.readArray(reader => InteractionModalData.deserializeCore(reader));
    }
}
