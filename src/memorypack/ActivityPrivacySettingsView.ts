import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ActivityPrivacySettingsView {
    displayCurrentActivity: boolean | null;
    shareActivityWithLargeServersDefault: boolean | null;
    allowFriendsToJoin: boolean | null;
    allowVoiceChannelMembersToJoin: boolean | null;

    constructor() {
        this.displayCurrentActivity = null;
        this.shareActivityWithLargeServersDefault = null;
        this.allowFriendsToJoin = null;
        this.allowVoiceChannelMembersToJoin = null;

    }

    static serialize(value: ActivityPrivacySettingsView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ActivityPrivacySettingsView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeNullableBoolean(value.displayCurrentActivity);
        writer.writeNullableBoolean(value.shareActivityWithLargeServersDefault);
        writer.writeNullableBoolean(value.allowFriendsToJoin);
        writer.writeNullableBoolean(value.allowVoiceChannelMembersToJoin);

    }

    static serializeArray(value: (ActivityPrivacySettingsView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ActivityPrivacySettingsView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ActivityPrivacySettingsView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ActivityPrivacySettingsView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ActivityPrivacySettingsView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ActivityPrivacySettingsView();
        if (count == 4) {
            value.displayCurrentActivity = reader.readNullableBoolean();
            value.shareActivityWithLargeServersDefault = reader.readNullableBoolean();
            value.allowFriendsToJoin = reader.readNullableBoolean();
            value.allowVoiceChannelMembersToJoin = reader.readNullableBoolean();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.displayCurrentActivity = reader.readNullableBoolean(); if (count == 1) return value;
            value.shareActivityWithLargeServersDefault = reader.readNullableBoolean(); if (count == 2) return value;
            value.allowFriendsToJoin = reader.readNullableBoolean(); if (count == 3) return value;
            value.allowVoiceChannelMembersToJoin = reader.readNullableBoolean(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ActivityPrivacySettingsView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ActivityPrivacySettingsView | null)[] | null {
        return reader.readArray(reader => ActivityPrivacySettingsView.deserializeCore(reader));
    }
}
