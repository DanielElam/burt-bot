import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class ClanMemberRemoved implements IGatewayEvent {
    clanId: string | null;
    userId: string | null;

    constructor() {
        this.clanId = null;
        this.userId = null;

    }

    static serialize(value: ClanMemberRemoved | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanMemberRemoved | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.clanId);
        writer.writeString(value.userId);

    }

    static serializeArray(value: (ClanMemberRemoved | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanMemberRemoved | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanMemberRemoved.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanMemberRemoved | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanMemberRemoved | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanMemberRemoved();
        if (count == 2) {
            value.clanId = reader.readString();
            value.userId = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.userId = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanMemberRemoved | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanMemberRemoved | null)[] | null {
        return reader.readArray(reader => ClanMemberRemoved.deserializeCore(reader));
    }
}
