import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ClanRoleView } from "./ClanRoleView.js";

export class ClanRolesUpdated implements IGatewayEvent {
    clanId: string | null;
    roles: Map<string | null, ClanRoleView | null> | null;

    constructor() {
        this.clanId = null;
        this.roles = null;

    }

    static serialize(value: ClanRolesUpdated | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanRolesUpdated | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.clanId);
        writer.writeMap(value.roles, (writer, x) => writer.writeString(x), (writer, x) => ClanRoleView.serializeCore(writer, x));

    }

    static serializeArray(value: (ClanRolesUpdated | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanRolesUpdated | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanRolesUpdated.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanRolesUpdated | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanRolesUpdated | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanRolesUpdated();
        if (count == 2) {
            value.clanId = reader.readString();
            value.roles = reader.readMap(reader => reader.readString(), reader => ClanRoleView.deserializeCore(reader));

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.roles = reader.readMap(reader => reader.readString(), reader => ClanRoleView.deserializeCore(reader)); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanRolesUpdated | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanRolesUpdated | null)[] | null {
        return reader.readArray(reader => ClanRolesUpdated.deserializeCore(reader));
    }
}
