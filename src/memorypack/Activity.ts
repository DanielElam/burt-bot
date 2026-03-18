import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ActivityType } from "./ActivityType.js";
import { ActivityPlatformType } from "./ActivityPlatformType.js";
import { ActivityFlags } from "./ActivityFlags.js";
import { ActivityTimestamps } from "./ActivityTimestamps.js";
import { ActivityAssets } from "./ActivityAssets.js";
import { ActivityParty } from "./ActivityParty.js";
import { ActivitySecrets } from "./ActivitySecrets.js";
import { ActivityEmote } from "./ActivityEmote.js";
import { ActivityMetadata } from "./ActivityMetadata.js";

export class Activity {
    activityId: string | null;
    name: string | null;
    type: ActivityType;
    url: string | null;
    createdAt: Date;
    sessionId: string | null;
    platform: number | null;
    timestamps: ActivityTimestamps | null;
    assets: ActivityAssets | null;
    party: ActivityParty | null;
    secrets: ActivitySecrets | null;
    emote: ActivityEmote | null;
    metadata: ActivityMetadata | null;
    applicationId: string | null;
    instance: string | null;
    flags: number | null;
    details: string | null;
    partyStatus: string | null;
    syncId: string | null;
    buttons: (string | null)[] | null;

    constructor() {
        this.activityId = null;
        this.name = null;
        this.type = 0;
        this.url = null;
        this.createdAt = new Date(0);
        this.sessionId = null;
        this.platform = null;
        this.timestamps = null;
        this.assets = null;
        this.party = null;
        this.secrets = null;
        this.emote = null;
        this.metadata = null;
        this.applicationId = null;
        this.instance = null;
        this.flags = null;
        this.details = null;
        this.partyStatus = null;
        this.syncId = null;
        this.buttons = null;

    }

    static serialize(value: Activity | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: Activity | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(20);
        writer.writeString(value.activityId);
        writer.writeString(value.name);
        writer.writeInt32(value.type);
        writer.writeString(value.url);
        writer.writeDate(value.createdAt);
        writer.writeString(value.sessionId);
        writer.writeNullableInt32(value.platform);
        ActivityTimestamps.serializeCore(writer, value.timestamps);
        ActivityAssets.serializeCore(writer, value.assets);
        ActivityParty.serializeCore(writer, value.party);
        ActivitySecrets.serializeCore(writer, value.secrets);
        ActivityEmote.serializeCore(writer, value.emote);
        ActivityMetadata.serializeCore(writer, value.metadata);
        writer.writeString(value.applicationId);
        writer.writeString(value.instance);
        writer.writeNullableInt32(value.flags);
        writer.writeString(value.details);
        writer.writeString(value.partyStatus);
        writer.writeString(value.syncId);
        writer.writeArray(value.buttons, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (Activity | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (Activity | null)[] | null): void {
        writer.writeArray(value, (writer, x) => Activity.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): Activity | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): Activity | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new Activity();
        if (count == 20) {
            value.activityId = reader.readString();
            value.name = reader.readString();
            value.type = reader.readInt32();
            value.url = reader.readString();
            value.createdAt = reader.readDate();
            value.sessionId = reader.readString();
            value.platform = reader.readNullableInt32();
            value.timestamps = ActivityTimestamps.deserializeCore(reader);
            value.assets = ActivityAssets.deserializeCore(reader);
            value.party = ActivityParty.deserializeCore(reader);
            value.secrets = ActivitySecrets.deserializeCore(reader);
            value.emote = ActivityEmote.deserializeCore(reader);
            value.metadata = ActivityMetadata.deserializeCore(reader);
            value.applicationId = reader.readString();
            value.instance = reader.readString();
            value.flags = reader.readNullableInt32();
            value.details = reader.readString();
            value.partyStatus = reader.readString();
            value.syncId = reader.readString();
            value.buttons = reader.readArray(reader => reader.readString());

        }
        else if (count > 20) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.activityId = reader.readString(); if (count == 1) return value;
            value.name = reader.readString(); if (count == 2) return value;
            value.type = reader.readInt32(); if (count == 3) return value;
            value.url = reader.readString(); if (count == 4) return value;
            value.createdAt = reader.readDate(); if (count == 5) return value;
            value.sessionId = reader.readString(); if (count == 6) return value;
            value.platform = reader.readNullableInt32(); if (count == 7) return value;
            value.timestamps = ActivityTimestamps.deserializeCore(reader); if (count == 8) return value;
            value.assets = ActivityAssets.deserializeCore(reader); if (count == 9) return value;
            value.party = ActivityParty.deserializeCore(reader); if (count == 10) return value;
            value.secrets = ActivitySecrets.deserializeCore(reader); if (count == 11) return value;
            value.emote = ActivityEmote.deserializeCore(reader); if (count == 12) return value;
            value.metadata = ActivityMetadata.deserializeCore(reader); if (count == 13) return value;
            value.applicationId = reader.readString(); if (count == 14) return value;
            value.instance = reader.readString(); if (count == 15) return value;
            value.flags = reader.readNullableInt32(); if (count == 16) return value;
            value.details = reader.readString(); if (count == 17) return value;
            value.partyStatus = reader.readString(); if (count == 18) return value;
            value.syncId = reader.readString(); if (count == 19) return value;
            value.buttons = reader.readArray(reader => reader.readString()); if (count == 20) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (Activity | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (Activity | null)[] | null {
        return reader.readArray(reader => Activity.deserializeCore(reader));
    }
}
