import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ActivityPrivacySettingsView } from "./ActivityPrivacySettingsView.js";

export class ModifyActivityPrivacySettings implements IGatewayEvent {
    settings: ActivityPrivacySettingsView | null;

    constructor() {
        this.settings = null;

    }

    static serialize(value: ModifyActivityPrivacySettings | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ModifyActivityPrivacySettings | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        ActivityPrivacySettingsView.serializeCore(writer, value.settings);

    }

    static serializeArray(value: (ModifyActivityPrivacySettings | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ModifyActivityPrivacySettings | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ModifyActivityPrivacySettings.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ModifyActivityPrivacySettings | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ModifyActivityPrivacySettings | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ModifyActivityPrivacySettings();
        if (count == 1) {
            value.settings = ActivityPrivacySettingsView.deserializeCore(reader);

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.settings = ActivityPrivacySettingsView.deserializeCore(reader); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ModifyActivityPrivacySettings | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ModifyActivityPrivacySettings | null)[] | null {
        return reader.readArray(reader => ModifyActivityPrivacySettings.deserializeCore(reader));
    }
}
