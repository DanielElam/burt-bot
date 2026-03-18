import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { UserView } from "./UserView.js";

export class TeamCreateEditorJoined implements IGatewayEvent {
    placeId: string | null;
    user: UserView | null;

    constructor() {
        this.placeId = null;
        this.user = null;

    }

    static serialize(value: TeamCreateEditorJoined | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: TeamCreateEditorJoined | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.placeId);
        UserView.serializeCore(writer, value.user);

    }

    static serializeArray(value: (TeamCreateEditorJoined | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (TeamCreateEditorJoined | null)[] | null): void {
        writer.writeArray(value, (writer, x) => TeamCreateEditorJoined.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): TeamCreateEditorJoined | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): TeamCreateEditorJoined | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new TeamCreateEditorJoined();
        if (count == 2) {
            value.placeId = reader.readString();
            value.user = UserView.deserializeCore(reader);

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.placeId = reader.readString(); if (count == 1) return value;
            value.user = UserView.deserializeCore(reader); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (TeamCreateEditorJoined | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (TeamCreateEditorJoined | null)[] | null {
        return reader.readArray(reader => TeamCreateEditorJoined.deserializeCore(reader));
    }
}
