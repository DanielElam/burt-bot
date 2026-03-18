import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { NotificationSettingsView } from "./NotificationSettingsView.js";

export class ModifyNotificationSettings implements IGatewayEvent {
    settings: NotificationSettingsView | null;

    constructor() {
        this.settings = null;

    }

    static serialize(value: ModifyNotificationSettings | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ModifyNotificationSettings | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        NotificationSettingsView.serializeCore(writer, value.settings);

    }

    static serializeArray(value: (ModifyNotificationSettings | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ModifyNotificationSettings | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ModifyNotificationSettings.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ModifyNotificationSettings | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ModifyNotificationSettings | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ModifyNotificationSettings();
        if (count == 1) {
            value.settings = NotificationSettingsView.deserializeCore(reader);

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.settings = NotificationSettingsView.deserializeCore(reader); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ModifyNotificationSettings | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ModifyNotificationSettings | null)[] | null {
        return reader.readArray(reader => ModifyNotificationSettings.deserializeCore(reader));
    }
}
