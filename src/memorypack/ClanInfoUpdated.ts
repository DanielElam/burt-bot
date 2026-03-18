import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ClanView } from "./ClanView.js";

export class ClanInfoUpdated implements IGatewayEvent {
    clan: ClanView | null;

    constructor() {
        this.clan = null;

    }

    static serialize(value: ClanInfoUpdated | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanInfoUpdated | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        ClanView.serializeCore(writer, value.clan);

    }

    static serializeArray(value: (ClanInfoUpdated | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanInfoUpdated | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanInfoUpdated.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanInfoUpdated | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanInfoUpdated | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanInfoUpdated();
        if (count == 1) {
            value.clan = ClanView.deserializeCore(reader);

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clan = ClanView.deserializeCore(reader); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanInfoUpdated | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanInfoUpdated | null)[] | null {
        return reader.readArray(reader => ClanInfoUpdated.deserializeCore(reader));
    }
}
