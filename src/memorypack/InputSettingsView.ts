import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class InputSettingsView {
    mouseSensitivity: number | null;
    mouseSensitivityVehicle: number | null;

    constructor() {
        this.mouseSensitivity = null;
        this.mouseSensitivityVehicle = null;

    }

    static serialize(value: InputSettingsView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: InputSettingsView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeNullableFloat32(value.mouseSensitivity);
        writer.writeNullableFloat32(value.mouseSensitivityVehicle);

    }

    static serializeArray(value: (InputSettingsView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (InputSettingsView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => InputSettingsView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): InputSettingsView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): InputSettingsView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new InputSettingsView();
        if (count == 2) {
            value.mouseSensitivity = reader.readNullableFloat32();
            value.mouseSensitivityVehicle = reader.readNullableFloat32();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.mouseSensitivity = reader.readNullableFloat32(); if (count == 1) return value;
            value.mouseSensitivityVehicle = reader.readNullableFloat32(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (InputSettingsView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (InputSettingsView | null)[] | null {
        return reader.readArray(reader => InputSettingsView.deserializeCore(reader));
    }
}
