import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class PlaceViewPlayableDevicesView {
    desktop: boolean;
    mobile: boolean;
    console: boolean;

    constructor() {
        this.desktop = false;
        this.mobile = false;
        this.console = false;

    }

    static serialize(value: PlaceViewPlayableDevicesView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PlaceViewPlayableDevicesView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeBoolean(value.desktop);
        writer.writeBoolean(value.mobile);
        writer.writeBoolean(value.console);

    }

    static serializeArray(value: (PlaceViewPlayableDevicesView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PlaceViewPlayableDevicesView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PlaceViewPlayableDevicesView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PlaceViewPlayableDevicesView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PlaceViewPlayableDevicesView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PlaceViewPlayableDevicesView();
        if (count == 3) {
            value.desktop = reader.readBoolean();
            value.mobile = reader.readBoolean();
            value.console = reader.readBoolean();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.desktop = reader.readBoolean(); if (count == 1) return value;
            value.mobile = reader.readBoolean(); if (count == 2) return value;
            value.console = reader.readBoolean(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PlaceViewPlayableDevicesView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PlaceViewPlayableDevicesView | null)[] | null {
        return reader.readArray(reader => PlaceViewPlayableDevicesView.deserializeCore(reader));
    }
}
