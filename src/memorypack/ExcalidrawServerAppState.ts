import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ExcalidrawServerAppState {
    lockedMultiSelections: Map<string | null, boolean> | null;

    constructor() {
        this.lockedMultiSelections = null;

    }

    static serialize(value: ExcalidrawServerAppState | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExcalidrawServerAppState | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeMap(value.lockedMultiSelections, (writer, x) => writer.writeString(x), (writer, x) => writer.writeBoolean(x));

    }

    static serializeArray(value: (ExcalidrawServerAppState | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExcalidrawServerAppState | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExcalidrawServerAppState.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExcalidrawServerAppState | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExcalidrawServerAppState | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExcalidrawServerAppState();
        if (count == 1) {
            value.lockedMultiSelections = reader.readMap(reader => reader.readString(), reader => reader.readBoolean());

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.lockedMultiSelections = reader.readMap(reader => reader.readString(), reader => reader.readBoolean()); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExcalidrawServerAppState | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExcalidrawServerAppState | null)[] | null {
        return reader.readArray(reader => ExcalidrawServerAppState.deserializeCore(reader));
    }
}
