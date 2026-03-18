import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { UserSettingsView } from "./UserSettingsView.js";

export class UserSettingsUpdate implements IGatewayEvent {
    settings: UserSettingsView | null;

    constructor() {
        this.settings = null;

    }

    static serialize(value: UserSettingsUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UserSettingsUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        UserSettingsView.serializeCore(writer, value.settings);

    }

    static serializeArray(value: (UserSettingsUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UserSettingsUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UserSettingsUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UserSettingsUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UserSettingsUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UserSettingsUpdate();
        if (count == 1) {
            value.settings = UserSettingsView.deserializeCore(reader);

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.settings = UserSettingsView.deserializeCore(reader); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UserSettingsUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UserSettingsUpdate | null)[] | null {
        return reader.readArray(reader => UserSettingsUpdate.deserializeCore(reader));
    }
}
