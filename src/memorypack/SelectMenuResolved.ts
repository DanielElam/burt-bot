import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ChannelView } from "./ChannelView.js";
import { ClanRoleView } from "./ClanRoleView.js";
import { UserView } from "./UserView.js";
import { ClanMemberView } from "./ClanMemberView.js";

export class SelectMenuResolved {
    channels: Map<string | null, ChannelView | null> | null;
    roles: Map<string | null, ClanRoleView | null> | null;
    users: Map<string | null, UserView | null> | null;
    members: Map<string | null, ClanMemberView | null> | null;

    constructor() {
        this.channels = null;
        this.roles = null;
        this.users = null;
        this.members = null;

    }

    static serialize(value: SelectMenuResolved | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: SelectMenuResolved | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeMap(value.channels, (writer, x) => writer.writeString(x), (writer, x) => ChannelView.serializeCore(writer, x));
        writer.writeMap(value.roles, (writer, x) => writer.writeString(x), (writer, x) => ClanRoleView.serializeCore(writer, x));
        writer.writeMap(value.users, (writer, x) => writer.writeString(x), (writer, x) => UserView.serializeCore(writer, x));
        writer.writeMap(value.members, (writer, x) => writer.writeString(x), (writer, x) => ClanMemberView.serializeCore(writer, x));

    }

    static serializeArray(value: (SelectMenuResolved | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (SelectMenuResolved | null)[] | null): void {
        writer.writeArray(value, (writer, x) => SelectMenuResolved.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): SelectMenuResolved | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): SelectMenuResolved | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new SelectMenuResolved();
        if (count == 4) {
            value.channels = reader.readMap(reader => reader.readString(), reader => ChannelView.deserializeCore(reader));
            value.roles = reader.readMap(reader => reader.readString(), reader => ClanRoleView.deserializeCore(reader));
            value.users = reader.readMap(reader => reader.readString(), reader => UserView.deserializeCore(reader));
            value.members = reader.readMap(reader => reader.readString(), reader => ClanMemberView.deserializeCore(reader));

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.channels = reader.readMap(reader => reader.readString(), reader => ChannelView.deserializeCore(reader)); if (count == 1) return value;
            value.roles = reader.readMap(reader => reader.readString(), reader => ClanRoleView.deserializeCore(reader)); if (count == 2) return value;
            value.users = reader.readMap(reader => reader.readString(), reader => UserView.deserializeCore(reader)); if (count == 3) return value;
            value.members = reader.readMap(reader => reader.readString(), reader => ClanMemberView.deserializeCore(reader)); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (SelectMenuResolved | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (SelectMenuResolved | null)[] | null {
        return reader.readArray(reader => SelectMenuResolved.deserializeCore(reader));
    }
}
