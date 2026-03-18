import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ChannelOverrideFlags } from "./ChannelOverrideFlags.js";
import { MessageNotificationLevel } from "./MessageNotificationLevel.js";
import { MuteConfig } from "./MuteConfig.js";

export class ChannelOverride {
    collapsed: boolean;
    flags: ChannelOverrideFlags;
    messageNotifications: MessageNotificationLevel;
    muted: boolean;
    muteConfig: MuteConfig | null;

    constructor() {
        this.collapsed = false;
        this.flags = 0;
        this.messageNotifications = 0;
        this.muted = false;
        this.muteConfig = null;

    }

    static serialize(value: ChannelOverride | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ChannelOverride | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeBoolean(value.collapsed);
        writer.writeInt32(value.flags);
        writer.writeInt32(value.messageNotifications);
        writer.writeBoolean(value.muted);
        MuteConfig.serializeCore(writer, value.muteConfig);

    }

    static serializeArray(value: (ChannelOverride | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ChannelOverride | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ChannelOverride.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ChannelOverride | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ChannelOverride | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ChannelOverride();
        if (count == 5) {
            value.collapsed = reader.readBoolean();
            value.flags = reader.readInt32();
            value.messageNotifications = reader.readInt32();
            value.muted = reader.readBoolean();
            value.muteConfig = MuteConfig.deserializeCore(reader);

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.collapsed = reader.readBoolean(); if (count == 1) return value;
            value.flags = reader.readInt32(); if (count == 2) return value;
            value.messageNotifications = reader.readInt32(); if (count == 3) return value;
            value.muted = reader.readBoolean(); if (count == 4) return value;
            value.muteConfig = MuteConfig.deserializeCore(reader); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ChannelOverride | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ChannelOverride | null)[] | null {
        return reader.readArray(reader => ChannelOverride.deserializeCore(reader));
    }
}
