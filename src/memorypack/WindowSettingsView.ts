import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class WindowSettingsView {
    openOnStartup: boolean | null;
    startMinimised: boolean | null;
    minimiseToTray: boolean | null;

    constructor() {
        this.openOnStartup = null;
        this.startMinimised = null;
        this.minimiseToTray = null;

    }

    static serialize(value: WindowSettingsView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: WindowSettingsView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeNullableBoolean(value.openOnStartup);
        writer.writeNullableBoolean(value.startMinimised);
        writer.writeNullableBoolean(value.minimiseToTray);

    }

    static serializeArray(value: (WindowSettingsView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (WindowSettingsView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => WindowSettingsView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): WindowSettingsView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): WindowSettingsView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new WindowSettingsView();
        if (count == 3) {
            value.openOnStartup = reader.readNullableBoolean();
            value.startMinimised = reader.readNullableBoolean();
            value.minimiseToTray = reader.readNullableBoolean();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.openOnStartup = reader.readNullableBoolean(); if (count == 1) return value;
            value.startMinimised = reader.readNullableBoolean(); if (count == 2) return value;
            value.minimiseToTray = reader.readNullableBoolean(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (WindowSettingsView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (WindowSettingsView | null)[] | null {
        return reader.readArray(reader => WindowSettingsView.deserializeCore(reader));
    }
}
