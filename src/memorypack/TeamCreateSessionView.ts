import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { TeamCreateSessionStatus } from "./TeamCreateSessionStatus.js";
import { UserView } from "./UserView.js";

export class TeamCreateSessionView {
    placeId: string | null;
    status: TeamCreateSessionStatus;
    editorCount: number;
    editors: (UserView | null)[] | null;
    startedAt: Date;
    lastActivityAt: Date;

    constructor() {
        this.placeId = null;
        this.status = 0;
        this.editorCount = 0;
        this.editors = null;
        this.startedAt = new Date(0);
        this.lastActivityAt = new Date(0);

    }

    static serialize(value: TeamCreateSessionView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: TeamCreateSessionView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeString(value.placeId);
        writer.writeInt32(value.status);
        writer.writeInt32(value.editorCount);
        writer.writeArray(value.editors, (writer, x) => UserView.serializeCore(writer, x));
        writer.writeDate(value.startedAt);
        writer.writeDate(value.lastActivityAt);

    }

    static serializeArray(value: (TeamCreateSessionView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (TeamCreateSessionView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => TeamCreateSessionView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): TeamCreateSessionView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): TeamCreateSessionView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new TeamCreateSessionView();
        if (count == 6) {
            value.placeId = reader.readString();
            value.status = reader.readInt32();
            value.editorCount = reader.readInt32();
            value.editors = reader.readArray(reader => UserView.deserializeCore(reader));
            value.startedAt = reader.readDate();
            value.lastActivityAt = reader.readDate();

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.placeId = reader.readString(); if (count == 1) return value;
            value.status = reader.readInt32(); if (count == 2) return value;
            value.editorCount = reader.readInt32(); if (count == 3) return value;
            value.editors = reader.readArray(reader => UserView.deserializeCore(reader)); if (count == 4) return value;
            value.startedAt = reader.readDate(); if (count == 5) return value;
            value.lastActivityAt = reader.readDate(); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (TeamCreateSessionView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (TeamCreateSessionView | null)[] | null {
        return reader.readArray(reader => TeamCreateSessionView.deserializeCore(reader));
    }
}
