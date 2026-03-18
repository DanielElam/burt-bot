import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ExcalidrawElement } from "./ExcalidrawElement.js";

export class Req {
    clanId: string | null;
    channelId: string | null;
    elements: (ExcalidrawElement | null)[] | null;

    constructor() {
        this.clanId = null;
        this.channelId = null;
        this.elements = null;

    }

    static serialize(value: Req | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: Req | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        writer.writeArray(value.elements, (writer, x) => ExcalidrawElement.serializeCore(writer, x));

    }

    static serializeArray(value: (Req | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (Req | null)[] | null): void {
        writer.writeArray(value, (writer, x) => Req.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): Req | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): Req | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new Req();
        if (count == 3) {
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.elements = reader.readArray(reader => ExcalidrawElement.deserializeCore(reader));

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;
            value.elements = reader.readArray(reader => ExcalidrawElement.deserializeCore(reader)); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (Req | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (Req | null)[] | null {
        return reader.readArray(reader => Req.deserializeCore(reader));
    }
}
