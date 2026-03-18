import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { PrivacySettingsView } from "./PrivacySettingsView.js";

export class ModifyPrivacySettings implements IGatewayEvent {
    settings: PrivacySettingsView | null;

    constructor() {
        this.settings = null;

    }

    static serialize(value: ModifyPrivacySettings | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ModifyPrivacySettings | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        PrivacySettingsView.serializeCore(writer, value.settings);

    }

    static serializeArray(value: (ModifyPrivacySettings | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ModifyPrivacySettings | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ModifyPrivacySettings.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ModifyPrivacySettings | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ModifyPrivacySettings | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ModifyPrivacySettings();
        if (count == 1) {
            value.settings = PrivacySettingsView.deserializeCore(reader);

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.settings = PrivacySettingsView.deserializeCore(reader); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ModifyPrivacySettings | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ModifyPrivacySettings | null)[] | null {
        return reader.readArray(reader => ModifyPrivacySettings.deserializeCore(reader));
    }
}
