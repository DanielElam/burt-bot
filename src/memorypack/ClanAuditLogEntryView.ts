import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ClanAuditLogAction } from "./ClanAuditLogAction.js";
import { UserView } from "./UserView.js";
import { AuditLogChangeView } from "./AuditLogChangeView.js";

export class ClanAuditLogEntryView {
    entryId: string | null;
    actionType: ClanAuditLogAction;
    actor: UserView | null;
    targetId: string | null;
    changes: (AuditLogChangeView | null)[] | null;
    options: Map<string | null, string | null> | null;
    reason: string | null;
    createdAt: Date;

    constructor() {
        this.entryId = null;
        this.actionType = 0;
        this.actor = null;
        this.targetId = null;
        this.changes = null;
        this.options = null;
        this.reason = null;
        this.createdAt = new Date(0);

    }

    static serialize(value: ClanAuditLogEntryView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanAuditLogEntryView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(8);
        writer.writeString(value.entryId);
        writer.writeInt16(value.actionType);
        UserView.serializeCore(writer, value.actor);
        writer.writeString(value.targetId);
        writer.writeArray(value.changes, (writer, x) => AuditLogChangeView.serializeCore(writer, x));
        writer.writeMap(value.options, (writer, x) => writer.writeString(x), (writer, x) => writer.writeString(x));
        writer.writeString(value.reason);
        writer.writeDate(value.createdAt);

    }

    static serializeArray(value: (ClanAuditLogEntryView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanAuditLogEntryView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanAuditLogEntryView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanAuditLogEntryView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanAuditLogEntryView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanAuditLogEntryView();
        if (count == 8) {
            value.entryId = reader.readString();
            value.actionType = reader.readInt16();
            value.actor = UserView.deserializeCore(reader);
            value.targetId = reader.readString();
            value.changes = reader.readArray(reader => AuditLogChangeView.deserializeCore(reader));
            value.options = reader.readMap(reader => reader.readString(), reader => reader.readString());
            value.reason = reader.readString();
            value.createdAt = reader.readDate();

        }
        else if (count > 8) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.entryId = reader.readString(); if (count == 1) return value;
            value.actionType = reader.readInt16(); if (count == 2) return value;
            value.actor = UserView.deserializeCore(reader); if (count == 3) return value;
            value.targetId = reader.readString(); if (count == 4) return value;
            value.changes = reader.readArray(reader => AuditLogChangeView.deserializeCore(reader)); if (count == 5) return value;
            value.options = reader.readMap(reader => reader.readString(), reader => reader.readString()); if (count == 6) return value;
            value.reason = reader.readString(); if (count == 7) return value;
            value.createdAt = reader.readDate(); if (count == 8) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanAuditLogEntryView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanAuditLogEntryView | null)[] | null {
        return reader.readArray(reader => ClanAuditLogEntryView.deserializeCore(reader));
    }
}
