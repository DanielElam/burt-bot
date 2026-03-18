import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class NotificationSettingsView {
    enableDesktopNotifications: boolean | null;
    enableUnreadMessageBadge: boolean | null;
    enableTaskbarFlashing: boolean | null;
    pushNotificationInactiveTimeOut: string | null;
    enableFriendRequestNotifications: boolean | null;

    constructor() {
        this.enableDesktopNotifications = null;
        this.enableUnreadMessageBadge = null;
        this.enableTaskbarFlashing = null;
        this.pushNotificationInactiveTimeOut = null;
        this.enableFriendRequestNotifications = null;

    }

    static serialize(value: NotificationSettingsView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: NotificationSettingsView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeNullableBoolean(value.enableDesktopNotifications);
        writer.writeNullableBoolean(value.enableUnreadMessageBadge);
        writer.writeNullableBoolean(value.enableTaskbarFlashing);
        writer.writeString(value.pushNotificationInactiveTimeOut);
        writer.writeNullableBoolean(value.enableFriendRequestNotifications);

    }

    static serializeArray(value: (NotificationSettingsView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (NotificationSettingsView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => NotificationSettingsView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): NotificationSettingsView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): NotificationSettingsView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new NotificationSettingsView();
        if (count == 5) {
            value.enableDesktopNotifications = reader.readNullableBoolean();
            value.enableUnreadMessageBadge = reader.readNullableBoolean();
            value.enableTaskbarFlashing = reader.readNullableBoolean();
            value.pushNotificationInactiveTimeOut = reader.readString();
            value.enableFriendRequestNotifications = reader.readNullableBoolean();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.enableDesktopNotifications = reader.readNullableBoolean(); if (count == 1) return value;
            value.enableUnreadMessageBadge = reader.readNullableBoolean(); if (count == 2) return value;
            value.enableTaskbarFlashing = reader.readNullableBoolean(); if (count == 3) return value;
            value.pushNotificationInactiveTimeOut = reader.readString(); if (count == 4) return value;
            value.enableFriendRequestNotifications = reader.readNullableBoolean(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (NotificationSettingsView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (NotificationSettingsView | null)[] | null {
        return reader.readArray(reader => NotificationSettingsView.deserializeCore(reader));
    }
}
