import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ClanMemberView } from "./ClanMemberView.js";

export class ClanMemberUpdated implements IGatewayEvent {
    clanId: string | null;
    member: ClanMemberView | null;

    constructor() {
        this.clanId = null;
        this.member = null;

    }

    static serialize(value: ClanMemberUpdated | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanMemberUpdated | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.clanId);
        ClanMemberView.serializeCore(writer, value.member);

    }

    static serializeArray(value: (ClanMemberUpdated | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanMemberUpdated | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanMemberUpdated.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanMemberUpdated | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanMemberUpdated | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanMemberUpdated();
        if (count == 2) {
            value.clanId = reader.readString();
            value.member = ClanMemberView.deserializeCore(reader);

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.member = ClanMemberView.deserializeCore(reader); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanMemberUpdated | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanMemberUpdated | null)[] | null {
        return reader.readArray(reader => ClanMemberUpdated.deserializeCore(reader));
    }
}
