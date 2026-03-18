import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ApplicationSkuView {
    id: string | null;
    sku: string | null;
    distributor: string | null;

    constructor() {
        this.id = null;
        this.sku = null;
        this.distributor = null;

    }

    static serialize(value: ApplicationSkuView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ApplicationSkuView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.id);
        writer.writeString(value.sku);
        writer.writeString(value.distributor);

    }

    static serializeArray(value: (ApplicationSkuView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ApplicationSkuView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ApplicationSkuView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ApplicationSkuView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ApplicationSkuView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ApplicationSkuView();
        if (count == 3) {
            value.id = reader.readString();
            value.sku = reader.readString();
            value.distributor = reader.readString();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.id = reader.readString(); if (count == 1) return value;
            value.sku = reader.readString(); if (count == 2) return value;
            value.distributor = reader.readString(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ApplicationSkuView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ApplicationSkuView | null)[] | null {
        return reader.readArray(reader => ApplicationSkuView.deserializeCore(reader));
    }
}
