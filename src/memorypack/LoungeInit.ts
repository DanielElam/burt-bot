import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ExcalidrawElement } from "./ExcalidrawElement.js";
import { ExcalidrawServerAppState } from "./ExcalidrawServerAppState.js";

export class LoungeInit implements IGatewayEvent {
    clanId: string | null;
    channelId: string | null;
    elements: (ExcalidrawElement | null)[] | null;
    appState: ExcalidrawServerAppState | null;
    scrollToContent: boolean;
    files: (string | null)[] | null;

    constructor() {
        this.clanId = null;
        this.channelId = null;
        this.elements = null;
        this.appState = null;
        this.scrollToContent = false;
        this.files = null;

    }

    static serialize(value: LoungeInit | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: LoungeInit | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        writer.writeArray(value.elements, (writer, x) => ExcalidrawElement.serializeCore(writer, x));
        ExcalidrawServerAppState.serializeCore(writer, value.appState);
        writer.writeBoolean(value.scrollToContent);
        writer.writeArray(value.files, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (LoungeInit | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (LoungeInit | null)[] | null): void {
        writer.writeArray(value, (writer, x) => LoungeInit.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): LoungeInit | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): LoungeInit | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new LoungeInit();
        if (count == 6) {
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.elements = reader.readArray(reader => ExcalidrawElement.deserializeCore(reader));
            value.appState = ExcalidrawServerAppState.deserializeCore(reader);
            value.scrollToContent = reader.readBoolean();
            value.files = reader.readArray(reader => reader.readString());

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;
            value.elements = reader.readArray(reader => ExcalidrawElement.deserializeCore(reader)); if (count == 3) return value;
            value.appState = ExcalidrawServerAppState.deserializeCore(reader); if (count == 4) return value;
            value.scrollToContent = reader.readBoolean(); if (count == 5) return value;
            value.files = reader.readArray(reader => reader.readString()); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (LoungeInit | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (LoungeInit | null)[] | null {
        return reader.readArray(reader => LoungeInit.deserializeCore(reader));
    }
}
