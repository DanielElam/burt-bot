import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ClanMemberFlags } from "./ClanMemberFlags.js";
import { UserView } from "./UserView.js";

export class ClanMemberView {
    user: UserView | null;
    roles: (string | null)[] | null;
    joinedAt: Date;
    deaf: boolean | null;
    mute: boolean | null;
    pending: boolean | null;
    timedOutUntil: Date | null;
    unusualDmActivityUntil: Date | null;
    flags: ClanMemberFlags;

    constructor() {
        this.user = null;
        this.roles = null;
        this.joinedAt = new Date(0);
        this.deaf = null;
        this.mute = null;
        this.pending = null;
        this.timedOutUntil = null;
        this.unusualDmActivityUntil = null;
        this.flags = 0;

    }

    static serialize(value: ClanMemberView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanMemberView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(9);
        UserView.serializeCore(writer, value.user);
        writer.writeArray(value.roles, (writer, x) => writer.writeString(x));
        writer.writeDate(value.joinedAt);
        writer.writeNullableBoolean(value.deaf);
        writer.writeNullableBoolean(value.mute);
        writer.writeNullableBoolean(value.pending);
        writer.writeNullableDate(value.timedOutUntil);
        writer.writeNullableDate(value.unusualDmActivityUntil);
        writer.writeInt32(value.flags);

    }

    static serializeArray(value: (ClanMemberView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanMemberView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanMemberView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanMemberView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanMemberView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanMemberView();
        if (count == 9) {
            value.user = UserView.deserializeCore(reader);
            value.roles = reader.readArray(reader => reader.readString());
            value.joinedAt = reader.readDate();
            value.deaf = reader.readNullableBoolean();
            value.mute = reader.readNullableBoolean();
            value.pending = reader.readNullableBoolean();
            value.timedOutUntil = reader.readNullableDate();
            value.unusualDmActivityUntil = reader.readNullableDate();
            value.flags = reader.readInt32();

        }
        else if (count > 9) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.user = UserView.deserializeCore(reader); if (count == 1) return value;
            value.roles = reader.readArray(reader => reader.readString()); if (count == 2) return value;
            value.joinedAt = reader.readDate(); if (count == 3) return value;
            value.deaf = reader.readNullableBoolean(); if (count == 4) return value;
            value.mute = reader.readNullableBoolean(); if (count == 5) return value;
            value.pending = reader.readNullableBoolean(); if (count == 6) return value;
            value.timedOutUntil = reader.readNullableDate(); if (count == 7) return value;
            value.unusualDmActivityUntil = reader.readNullableDate(); if (count == 8) return value;
            value.flags = reader.readInt32(); if (count == 9) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanMemberView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanMemberView | null)[] | null {
        return reader.readArray(reader => ClanMemberView.deserializeCore(reader));
    }
}
