import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ChannelOverrideFlags } from "./ChannelOverrideFlags.js";
import { MessageNotificationLevel } from "./MessageNotificationLevel.js";
import { MuteConfigView } from "./MuteConfigView.js";

export class ChannelOverrideView {
    collapsed: boolean | null;
    flags: number | null;
    messageNotifications: number | null;
    muted: boolean | null;
    muteConfig: MuteConfigView | null;

    constructor() {
        this.collapsed = null;
        this.flags = null;
        this.messageNotifications = null;
        this.muted = null;
        this.muteConfig = null;

    }

    static serialize(value: ChannelOverrideView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ChannelOverrideView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeNullableBoolean(value.collapsed);
        writer.writeNullableInt32(value.flags);
        writer.writeNullableInt32(value.messageNotifications);
        writer.writeNullableBoolean(value.muted);
        MuteConfigView.serializeCore(writer, value.muteConfig);

    }

    static serializeArray(value: (ChannelOverrideView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ChannelOverrideView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ChannelOverrideView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ChannelOverrideView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ChannelOverrideView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ChannelOverrideView();
        if (count == 5) {
            value.collapsed = reader.readNullableBoolean();
            value.flags = reader.readNullableInt32();
            value.messageNotifications = reader.readNullableInt32();
            value.muted = reader.readNullableBoolean();
            value.muteConfig = MuteConfigView.deserializeCore(reader);

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collapsed = reader.readNullableBoolean(); if (count == 1) return value;
            value.flags = reader.readNullableInt32(); if (count == 2) return value;
            value.messageNotifications = reader.readNullableInt32(); if (count == 3) return value;
            value.muted = reader.readNullableBoolean(); if (count == 4) return value;
            value.muteConfig = MuteConfigView.deserializeCore(reader); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ChannelOverrideView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ChannelOverrideView | null)[] | null {
        return reader.readArray(reader => ChannelOverrideView.deserializeCore(reader));
    }
}
