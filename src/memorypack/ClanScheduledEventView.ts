import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ClanEventPrivacyLevel } from "./ClanEventPrivacyLevel.js";
import { PresenceStatus } from "./PresenceStatus.js";
import { ClanEventType } from "./ClanEventType.js";
import { UserView } from "./UserView.js";
import { RecurrenceRule } from "./RecurrenceRule.js";
import { ClanEventExceptionView } from "./ClanEventExceptionView.js";

export class ClanScheduledEventView {
    eventId: string | null;
    clanId: string | null;
    channelId: string | null;
    creator: UserView | null;
    name: string | null;
    description: string | null;
    startAt: Date;
    endAt: Date;
    autoStart: boolean;
    privacyLevel: ClanEventPrivacyLevel;
    status: PresenceStatus;
    entityType: ClanEventType;
    entityId: string | null;
    userCount: number | null;
    recurrenceRule: RecurrenceRule | null;
    exceptions: (ClanEventExceptionView | null)[] | null;

    constructor() {
        this.eventId = null;
        this.clanId = null;
        this.channelId = null;
        this.creator = null;
        this.name = null;
        this.description = null;
        this.startAt = new Date(0);
        this.endAt = new Date(0);
        this.autoStart = false;
        this.privacyLevel = 0;
        this.status = 0;
        this.entityType = 0;
        this.entityId = null;
        this.userCount = null;
        this.recurrenceRule = null;
        this.exceptions = null;

    }

    static serialize(value: ClanScheduledEventView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanScheduledEventView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(16);
        writer.writeString(value.eventId);
        writer.writeString(value.clanId);
        writer.writeString(value.channelId);
        UserView.serializeCore(writer, value.creator);
        writer.writeString(value.name);
        writer.writeString(value.description);
        writer.writeDate(value.startAt);
        writer.writeDate(value.endAt);
        writer.writeBoolean(value.autoStart);
        writer.writeInt32(value.privacyLevel);
        writer.writeInt32(value.status);
        writer.writeInt32(value.entityType);
        writer.writeString(value.entityId);
        writer.writeNullableInt32(value.userCount);
        RecurrenceRule.serializeCore(writer, value.recurrenceRule);
        writer.writeArray(value.exceptions, (writer, x) => ClanEventExceptionView.serializeCore(writer, x));

    }

    static serializeArray(value: (ClanScheduledEventView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanScheduledEventView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanScheduledEventView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanScheduledEventView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanScheduledEventView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanScheduledEventView();
        if (count == 16) {
            value.eventId = reader.readString();
            value.clanId = reader.readString();
            value.channelId = reader.readString();
            value.creator = UserView.deserializeCore(reader);
            value.name = reader.readString();
            value.description = reader.readString();
            value.startAt = reader.readDate();
            value.endAt = reader.readDate();
            value.autoStart = reader.readBoolean();
            value.privacyLevel = reader.readInt32();
            value.status = reader.readInt32();
            value.entityType = reader.readInt32();
            value.entityId = reader.readString();
            value.userCount = reader.readNullableInt32();
            value.recurrenceRule = RecurrenceRule.deserializeCore(reader);
            value.exceptions = reader.readArray(reader => ClanEventExceptionView.deserializeCore(reader));

        }
        else if (count > 16) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.eventId = reader.readString(); if (count == 1) return value;
            value.clanId = reader.readString(); if (count == 2) return value;
            value.channelId = reader.readString(); if (count == 3) return value;
            value.creator = UserView.deserializeCore(reader); if (count == 4) return value;
            value.name = reader.readString(); if (count == 5) return value;
            value.description = reader.readString(); if (count == 6) return value;
            value.startAt = reader.readDate(); if (count == 7) return value;
            value.endAt = reader.readDate(); if (count == 8) return value;
            value.autoStart = reader.readBoolean(); if (count == 9) return value;
            value.privacyLevel = reader.readInt32(); if (count == 10) return value;
            value.status = reader.readInt32(); if (count == 11) return value;
            value.entityType = reader.readInt32(); if (count == 12) return value;
            value.entityId = reader.readString(); if (count == 13) return value;
            value.userCount = reader.readNullableInt32(); if (count == 14) return value;
            value.recurrenceRule = RecurrenceRule.deserializeCore(reader); if (count == 15) return value;
            value.exceptions = reader.readArray(reader => ClanEventExceptionView.deserializeCore(reader)); if (count == 16) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanScheduledEventView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanScheduledEventView | null)[] | null {
        return reader.readArray(reader => ClanScheduledEventView.deserializeCore(reader));
    }
}
