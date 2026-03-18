import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { PrimHubMessage } from "./PrimHubMessage.js";

export class PrimHubStreamBindingFailureMessage implements PrimHubMessage {
    id: string | null;
    bindingFailure: string | null;

    constructor() {
        this.id = null;
        this.bindingFailure = null;

    }

    static serialize(value: PrimHubStreamBindingFailureMessage | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrimHubStreamBindingFailureMessage | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.id);
        writer.writeString(value.bindingFailure);

    }

    static serializeArray(value: (PrimHubStreamBindingFailureMessage | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrimHubStreamBindingFailureMessage | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrimHubStreamBindingFailureMessage.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrimHubStreamBindingFailureMessage | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrimHubStreamBindingFailureMessage | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrimHubStreamBindingFailureMessage();
        if (count == 2) {
            value.id = reader.readString();
            value.bindingFailure = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.id = reader.readString(); if (count == 1) return value;
            value.bindingFailure = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PrimHubStreamBindingFailureMessage | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrimHubStreamBindingFailureMessage | null)[] | null {
        return reader.readArray(reader => PrimHubStreamBindingFailureMessage.deserializeCore(reader));
    }
}
