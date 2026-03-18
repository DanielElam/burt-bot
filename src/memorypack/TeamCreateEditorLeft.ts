import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class TeamCreateEditorLeft implements IGatewayEvent {
    placeId: string | null;
    userId: string | null;

    constructor() {
        this.placeId = null;
        this.userId = null;

    }

    static serialize(value: TeamCreateEditorLeft | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: TeamCreateEditorLeft | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.placeId);
        writer.writeString(value.userId);

    }

    static serializeArray(value: (TeamCreateEditorLeft | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (TeamCreateEditorLeft | null)[] | null): void {
        writer.writeArray(value, (writer, x) => TeamCreateEditorLeft.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): TeamCreateEditorLeft | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): TeamCreateEditorLeft | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new TeamCreateEditorLeft();
        if (count == 2) {
            value.placeId = reader.readString();
            value.userId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.placeId = reader.readString(); if (count == 1) return value;
            value.userId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (TeamCreateEditorLeft | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (TeamCreateEditorLeft | null)[] | null {
        return reader.readArray(reader => TeamCreateEditorLeft.deserializeCore(reader));
    }
}
