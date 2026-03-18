import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { InputSettingsView } from "./InputSettingsView.js";
import { AccountSettingsView } from "./AccountSettingsView.js";
import { PrivacySettingsView } from "./PrivacySettingsView.js";
import { TextImageSettingsView } from "./TextImageSettingsView.js";
import { NotificationSettingsView } from "./NotificationSettingsView.js";
import { LanguageSettingsView } from "./LanguageSettingsView.js";
import { WindowSettingsView } from "./WindowSettingsView.js";
import { AdvancedSettingsView } from "./AdvancedSettingsView.js";
import { ActivityPrivacySettingsView } from "./ActivityPrivacySettingsView.js";
import { UserClanSettingsView } from "./UserClanSettingsView.js";
import { ProfileSettingsView } from "./ProfileSettingsView.js";
import { ClanListEntryView } from "./ClanListEntryView.js";

export class UserSettingsView {
    version: number;
    input: InputSettingsView | null;
    account: AccountSettingsView | null;
    privacy: PrivacySettingsView | null;
    textImage: TextImageSettingsView | null;
    notifications: NotificationSettingsView | null;
    language: LanguageSettingsView | null;
    windows: WindowSettingsView | null;
    advanced: AdvancedSettingsView | null;
    activityPrivacy: ActivityPrivacySettingsView | null;
    clanSettings: Map<string | null, UserClanSettingsView | null> | null;
    profile: ProfileSettingsView | null;
    clanListOrder: (ClanListEntryView | null)[] | null;
    favouriteGifIds: (string | null)[] | null;

    constructor() {
        this.version = 0;
        this.input = null;
        this.account = null;
        this.privacy = null;
        this.textImage = null;
        this.notifications = null;
        this.language = null;
        this.windows = null;
        this.advanced = null;
        this.activityPrivacy = null;
        this.clanSettings = null;
        this.profile = null;
        this.clanListOrder = null;
        this.favouriteGifIds = null;

    }

    static serialize(value: UserSettingsView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UserSettingsView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(14);
        writer.writeInt32(value.version);
        InputSettingsView.serializeCore(writer, value.input);
        AccountSettingsView.serializeCore(writer, value.account);
        PrivacySettingsView.serializeCore(writer, value.privacy);
        TextImageSettingsView.serializeCore(writer, value.textImage);
        NotificationSettingsView.serializeCore(writer, value.notifications);
        LanguageSettingsView.serializeCore(writer, value.language);
        WindowSettingsView.serializeCore(writer, value.windows);
        AdvancedSettingsView.serializeCore(writer, value.advanced);
        ActivityPrivacySettingsView.serializeCore(writer, value.activityPrivacy);
        writer.writeMap(value.clanSettings, (writer, x) => writer.writeString(x), (writer, x) => UserClanSettingsView.serializeCore(writer, x));
        ProfileSettingsView.serializeCore(writer, value.profile);
        writer.writeArray(value.clanListOrder, (writer, x) => ClanListEntryView.serializeCore(writer, x));
        writer.writeArray(value.favouriteGifIds, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (UserSettingsView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UserSettingsView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UserSettingsView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UserSettingsView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UserSettingsView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UserSettingsView();
        if (count == 14) {
            value.version = reader.readInt32();
            value.input = InputSettingsView.deserializeCore(reader);
            value.account = AccountSettingsView.deserializeCore(reader);
            value.privacy = PrivacySettingsView.deserializeCore(reader);
            value.textImage = TextImageSettingsView.deserializeCore(reader);
            value.notifications = NotificationSettingsView.deserializeCore(reader);
            value.language = LanguageSettingsView.deserializeCore(reader);
            value.windows = WindowSettingsView.deserializeCore(reader);
            value.advanced = AdvancedSettingsView.deserializeCore(reader);
            value.activityPrivacy = ActivityPrivacySettingsView.deserializeCore(reader);
            value.clanSettings = reader.readMap(reader => reader.readString(), reader => UserClanSettingsView.deserializeCore(reader));
            value.profile = ProfileSettingsView.deserializeCore(reader);
            value.clanListOrder = reader.readArray(reader => ClanListEntryView.deserializeCore(reader));
            value.favouriteGifIds = reader.readArray(reader => reader.readString());

        }
        else if (count > 14) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.version = reader.readInt32(); if (count == 1) return value;
            value.input = InputSettingsView.deserializeCore(reader); if (count == 2) return value;
            value.account = AccountSettingsView.deserializeCore(reader); if (count == 3) return value;
            value.privacy = PrivacySettingsView.deserializeCore(reader); if (count == 4) return value;
            value.textImage = TextImageSettingsView.deserializeCore(reader); if (count == 5) return value;
            value.notifications = NotificationSettingsView.deserializeCore(reader); if (count == 6) return value;
            value.language = LanguageSettingsView.deserializeCore(reader); if (count == 7) return value;
            value.windows = WindowSettingsView.deserializeCore(reader); if (count == 8) return value;
            value.advanced = AdvancedSettingsView.deserializeCore(reader); if (count == 9) return value;
            value.activityPrivacy = ActivityPrivacySettingsView.deserializeCore(reader); if (count == 10) return value;
            value.clanSettings = reader.readMap(reader => reader.readString(), reader => UserClanSettingsView.deserializeCore(reader)); if (count == 11) return value;
            value.profile = ProfileSettingsView.deserializeCore(reader); if (count == 12) return value;
            value.clanListOrder = reader.readArray(reader => ClanListEntryView.deserializeCore(reader)); if (count == 13) return value;
            value.favouriteGifIds = reader.readArray(reader => reader.readString()); if (count == 14) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UserSettingsView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UserSettingsView | null)[] | null {
        return reader.readArray(reader => UserSettingsView.deserializeCore(reader));
    }
}
