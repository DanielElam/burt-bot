import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageType } from "./MessageType.js";
import { MessageFlags } from "./MessageFlags.js";
import { UserView } from "./UserView.js";
import { ClanRoleView } from "./ClanRoleView.js";
import { MessageAttachmentView } from "./MessageAttachmentView.js";
import { MessageEmbedUdt } from "./MessageEmbedUdt.js";
import { IMessageComponent } from "./IMessageComponent.js";
import { MessageStickerItem } from "./MessageStickerItem.js";
import { MessageSoundboardSoundView } from "./MessageSoundboardSoundView.js";
import { SelectMenuResolved } from "./SelectMenuResolved.js";

export class MessageSnapshotView {
    type: MessageType;
    content: string | null;
    createdAt: Date;
    modifiedAt: Date;
    mentions: (UserView | null)[] | null;
    mentionRoles: (ClanRoleView | null)[] | null;
    attachments: (MessageAttachmentView | null)[] | null;
    embeds: (MessageEmbedUdt | null)[] | null;
    components: (IMessageComponent | null)[] | null;
    stickerItems: (MessageStickerItem | null)[] | null;
    soundboardSounds: (MessageSoundboardSoundView | null)[] | null;
    resolved: SelectMenuResolved | null;
    flags: MessageFlags;

    constructor() {
        this.type = 0;
        this.content = null;
        this.createdAt = new Date(0);
        this.modifiedAt = new Date(0);
        this.mentions = null;
        this.mentionRoles = null;
        this.attachments = null;
        this.embeds = null;
        this.components = null;
        this.stickerItems = null;
        this.soundboardSounds = null;
        this.resolved = null;
        this.flags = 0;

    }

    static serialize(value: MessageSnapshotView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageSnapshotView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(13);
        writer.writeInt32(value.type);
        writer.writeString(value.content);
        writer.writeDate(value.createdAt);
        writer.writeDate(value.modifiedAt);
        writer.writeArray(value.mentions, (writer, x) => UserView.serializeCore(writer, x));
        writer.writeArray(value.mentionRoles, (writer, x) => ClanRoleView.serializeCore(writer, x));
        writer.writeArray(value.attachments, (writer, x) => MessageAttachmentView.serializeCore(writer, x));
        writer.writeArray(value.embeds, (writer, x) => MessageEmbedUdt.serializeCore(writer, x));
        writer.writeArray(value.components, (writer, x) => IMessageComponent.serializeCore(writer, x));
        writer.writeArray(value.stickerItems, (writer, x) => MessageStickerItem.serializeCore(writer, x));
        writer.writeArray(value.soundboardSounds, (writer, x) => MessageSoundboardSoundView.serializeCore(writer, x));
        SelectMenuResolved.serializeCore(writer, value.resolved);
        writer.writeInt32(value.flags);

    }

    static serializeArray(value: (MessageSnapshotView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageSnapshotView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageSnapshotView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageSnapshotView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageSnapshotView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageSnapshotView();
        if (count == 13) {
            value.type = reader.readInt32();
            value.content = reader.readString();
            value.createdAt = reader.readDate();
            value.modifiedAt = reader.readDate();
            value.mentions = reader.readArray(reader => UserView.deserializeCore(reader));
            value.mentionRoles = reader.readArray(reader => ClanRoleView.deserializeCore(reader));
            value.attachments = reader.readArray(reader => MessageAttachmentView.deserializeCore(reader));
            value.embeds = reader.readArray(reader => MessageEmbedUdt.deserializeCore(reader));
            value.components = reader.readArray(reader => IMessageComponent.deserializeCore(reader));
            value.stickerItems = reader.readArray(reader => MessageStickerItem.deserializeCore(reader));
            value.soundboardSounds = reader.readArray(reader => MessageSoundboardSoundView.deserializeCore(reader));
            value.resolved = SelectMenuResolved.deserializeCore(reader);
            value.flags = reader.readInt32();

        }
        else if (count > 13) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.content = reader.readString(); if (count == 2) return value;
            value.createdAt = reader.readDate(); if (count == 3) return value;
            value.modifiedAt = reader.readDate(); if (count == 4) return value;
            value.mentions = reader.readArray(reader => UserView.deserializeCore(reader)); if (count == 5) return value;
            value.mentionRoles = reader.readArray(reader => ClanRoleView.deserializeCore(reader)); if (count == 6) return value;
            value.attachments = reader.readArray(reader => MessageAttachmentView.deserializeCore(reader)); if (count == 7) return value;
            value.embeds = reader.readArray(reader => MessageEmbedUdt.deserializeCore(reader)); if (count == 8) return value;
            value.components = reader.readArray(reader => IMessageComponent.deserializeCore(reader)); if (count == 9) return value;
            value.stickerItems = reader.readArray(reader => MessageStickerItem.deserializeCore(reader)); if (count == 10) return value;
            value.soundboardSounds = reader.readArray(reader => MessageSoundboardSoundView.deserializeCore(reader)); if (count == 11) return value;
            value.resolved = SelectMenuResolved.deserializeCore(reader); if (count == 12) return value;
            value.flags = reader.readInt32(); if (count == 13) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageSnapshotView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageSnapshotView | null)[] | null {
        return reader.readArray(reader => MessageSnapshotView.deserializeCore(reader));
    }
}
