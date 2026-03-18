import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { UserClanSettingsView } from "./UserClanSettingsView.js";

export class ModifyUserClanSettings implements IGatewayEvent {
    clanId: string | null;
    settings: UserClanSettingsView | null;

    constructor() {
        this.clanId = null;
        this.settings = null;

    }

    static serialize(value: ModifyUserClanSettings | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ModifyUserClanSettings | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.clanId);
        UserClanSettingsView.serializeCore(writer, value.settings);

    }

    static serializeArray(value: (ModifyUserClanSettings | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ModifyUserClanSettings | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ModifyUserClanSettings.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ModifyUserClanSettings | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ModifyUserClanSettings | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ModifyUserClanSettings();
        if (count == 2) {
            value.clanId = reader.readString();
            value.settings = UserClanSettingsView.deserializeCore(reader);

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.settings = UserClanSettingsView.deserializeCore(reader); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ModifyUserClanSettings | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ModifyUserClanSettings | null)[] | null {
        return reader.readArray(reader => ModifyUserClanSettings.deserializeCore(reader));
    }
}
