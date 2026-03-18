import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class TeamCreateSessionStopped implements IGatewayEvent {
    placeId: string | null;

    constructor() {
        this.placeId = null;

    }

    static serialize(value: TeamCreateSessionStopped | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: TeamCreateSessionStopped | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        writer.writeString(value.placeId);

    }

    static serializeArray(value: (TeamCreateSessionStopped | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (TeamCreateSessionStopped | null)[] | null): void {
        writer.writeArray(value, (writer, x) => TeamCreateSessionStopped.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): TeamCreateSessionStopped | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): TeamCreateSessionStopped | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new TeamCreateSessionStopped();
        if (count == 1) {
            value.placeId = reader.readString();

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.placeId = reader.readString(); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (TeamCreateSessionStopped | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (TeamCreateSessionStopped | null)[] | null {
        return reader.readArray(reader => TeamCreateSessionStopped.deserializeCore(reader));
    }
}
