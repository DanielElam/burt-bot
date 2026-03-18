import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { UserClanSettingsView } from "./UserClanSettingsView.js";

export class UserClanSettingsUpdate {
    settings: UserClanSettingsView | null;

    constructor() {
        this.settings = null;

    }

    static serialize(value: UserClanSettingsUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UserClanSettingsUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        UserClanSettingsView.serializeCore(writer, value.settings);

    }

    static serializeArray(value: (UserClanSettingsUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UserClanSettingsUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UserClanSettingsUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UserClanSettingsUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UserClanSettingsUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UserClanSettingsUpdate();
        if (count == 1) {
            value.settings = UserClanSettingsView.deserializeCore(reader);

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.settings = UserClanSettingsView.deserializeCore(reader); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UserClanSettingsUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UserClanSettingsUpdate | null)[] | null {
        return reader.readArray(reader => UserClanSettingsUpdate.deserializeCore(reader));
    }
}
