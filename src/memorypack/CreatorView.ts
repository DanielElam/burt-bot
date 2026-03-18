import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { CreatorType } from "./CreatorType.js";
import { UserView } from "./UserView.js";
import { ClanView } from "./ClanView.js";

export class CreatorView {
    type: CreatorType;
    user: UserView | null;
    clan: ClanView | null;

    constructor() {
        this.type = 0;
        this.user = null;
        this.clan = null;

    }

    static serialize(value: CreatorView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: CreatorView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeInt32(value.type);
        UserView.serializeCore(writer, value.user);
        ClanView.serializeCore(writer, value.clan);

    }

    static serializeArray(value: (CreatorView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (CreatorView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => CreatorView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): CreatorView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): CreatorView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new CreatorView();
        if (count == 3) {
            value.type = reader.readInt32();
            value.user = UserView.deserializeCore(reader);
            value.clan = ClanView.deserializeCore(reader);

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.user = UserView.deserializeCore(reader); if (count == 2) return value;
            value.clan = ClanView.deserializeCore(reader); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (CreatorView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (CreatorView | null)[] | null {
        return reader.readArray(reader => CreatorView.deserializeCore(reader));
    }
}
