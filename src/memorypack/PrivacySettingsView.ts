import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ExplicitImageFilter } from "./ExplicitImageFilter.js";
import { SpamFilter } from "./SpamFilter.js";
import { FriendsListVisibility } from "./FriendsListVisibility.js";
import { ClansListVisibility } from "./ClansListVisibility.js";
import { BirthdayVisibility } from "./BirthdayVisibility.js";
import { StatusVisibility } from "./StatusVisibility.js";

export class PrivacySettingsView {
    explicitImageFilter: number | null;
    spamFilter: number | null;
    friendsVisibility: number | null;
    clansVisibility: number | null;
    allowDirectMessagesFromClanMembers: boolean | null;
    allowAccessToAgeRestrictedContentOnIOS: boolean | null;
    enableMessageRequestsFromRandosInClan: boolean | null;
    consentToDataAnalytics: boolean | null;
    consentToDataCustomisation: boolean | null;
    allowFriendRequestsFromEveryone: boolean | null;
    allowFriendRequestsFromMutuals: boolean | null;
    allowFriendRequestsFromClanMembers: boolean | null;
    allowFollowsFromEveryone: boolean | null;
    allowFollowsFromMutuals: boolean | null;
    allowFollowsFromClanMembers: boolean | null;
    birthdayVisibility: number | null;
    statusVisibility: number | null;

    constructor() {
        this.explicitImageFilter = null;
        this.spamFilter = null;
        this.friendsVisibility = null;
        this.clansVisibility = null;
        this.allowDirectMessagesFromClanMembers = null;
        this.allowAccessToAgeRestrictedContentOnIOS = null;
        this.enableMessageRequestsFromRandosInClan = null;
        this.consentToDataAnalytics = null;
        this.consentToDataCustomisation = null;
        this.allowFriendRequestsFromEveryone = null;
        this.allowFriendRequestsFromMutuals = null;
        this.allowFriendRequestsFromClanMembers = null;
        this.allowFollowsFromEveryone = null;
        this.allowFollowsFromMutuals = null;
        this.allowFollowsFromClanMembers = null;
        this.birthdayVisibility = null;
        this.statusVisibility = null;

    }

    static serialize(value: PrivacySettingsView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: PrivacySettingsView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(17);
        writer.writeNullableInt32(value.explicitImageFilter);
        writer.writeNullableInt32(value.spamFilter);
        writer.writeNullableInt32(value.friendsVisibility);
        writer.writeNullableInt32(value.clansVisibility);
        writer.writeNullableBoolean(value.allowDirectMessagesFromClanMembers);
        writer.writeNullableBoolean(value.allowAccessToAgeRestrictedContentOnIOS);
        writer.writeNullableBoolean(value.enableMessageRequestsFromRandosInClan);
        writer.writeNullableBoolean(value.consentToDataAnalytics);
        writer.writeNullableBoolean(value.consentToDataCustomisation);
        writer.writeNullableBoolean(value.allowFriendRequestsFromEveryone);
        writer.writeNullableBoolean(value.allowFriendRequestsFromMutuals);
        writer.writeNullableBoolean(value.allowFriendRequestsFromClanMembers);
        writer.writeNullableBoolean(value.allowFollowsFromEveryone);
        writer.writeNullableBoolean(value.allowFollowsFromMutuals);
        writer.writeNullableBoolean(value.allowFollowsFromClanMembers);
        writer.writeNullableInt32(value.birthdayVisibility);
        writer.writeNullableInt32(value.statusVisibility);

    }

    static serializeArray(value: (PrivacySettingsView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (PrivacySettingsView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => PrivacySettingsView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): PrivacySettingsView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): PrivacySettingsView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new PrivacySettingsView();
        if (count == 17) {
            value.explicitImageFilter = reader.readNullableInt32();
            value.spamFilter = reader.readNullableInt32();
            value.friendsVisibility = reader.readNullableInt32();
            value.clansVisibility = reader.readNullableInt32();
            value.allowDirectMessagesFromClanMembers = reader.readNullableBoolean();
            value.allowAccessToAgeRestrictedContentOnIOS = reader.readNullableBoolean();
            value.enableMessageRequestsFromRandosInClan = reader.readNullableBoolean();
            value.consentToDataAnalytics = reader.readNullableBoolean();
            value.consentToDataCustomisation = reader.readNullableBoolean();
            value.allowFriendRequestsFromEveryone = reader.readNullableBoolean();
            value.allowFriendRequestsFromMutuals = reader.readNullableBoolean();
            value.allowFriendRequestsFromClanMembers = reader.readNullableBoolean();
            value.allowFollowsFromEveryone = reader.readNullableBoolean();
            value.allowFollowsFromMutuals = reader.readNullableBoolean();
            value.allowFollowsFromClanMembers = reader.readNullableBoolean();
            value.birthdayVisibility = reader.readNullableInt32();
            value.statusVisibility = reader.readNullableInt32();

        }
        else if (count > 17) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.explicitImageFilter = reader.readNullableInt32(); if (count == 1) return value;
            value.spamFilter = reader.readNullableInt32(); if (count == 2) return value;
            value.friendsVisibility = reader.readNullableInt32(); if (count == 3) return value;
            value.clansVisibility = reader.readNullableInt32(); if (count == 4) return value;
            value.allowDirectMessagesFromClanMembers = reader.readNullableBoolean(); if (count == 5) return value;
            value.allowAccessToAgeRestrictedContentOnIOS = reader.readNullableBoolean(); if (count == 6) return value;
            value.enableMessageRequestsFromRandosInClan = reader.readNullableBoolean(); if (count == 7) return value;
            value.consentToDataAnalytics = reader.readNullableBoolean(); if (count == 8) return value;
            value.consentToDataCustomisation = reader.readNullableBoolean(); if (count == 9) return value;
            value.allowFriendRequestsFromEveryone = reader.readNullableBoolean(); if (count == 10) return value;
            value.allowFriendRequestsFromMutuals = reader.readNullableBoolean(); if (count == 11) return value;
            value.allowFriendRequestsFromClanMembers = reader.readNullableBoolean(); if (count == 12) return value;
            value.allowFollowsFromEveryone = reader.readNullableBoolean(); if (count == 13) return value;
            value.allowFollowsFromMutuals = reader.readNullableBoolean(); if (count == 14) return value;
            value.allowFollowsFromClanMembers = reader.readNullableBoolean(); if (count == 15) return value;
            value.birthdayVisibility = reader.readNullableInt32(); if (count == 16) return value;
            value.statusVisibility = reader.readNullableInt32(); if (count == 17) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (PrivacySettingsView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (PrivacySettingsView | null)[] | null {
        return reader.readArray(reader => PrivacySettingsView.deserializeCore(reader));
    }
}
