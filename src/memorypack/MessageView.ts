import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageType } from "./MessageType.js";
import { UserView } from "./UserView.js";
import { MessageAttachmentView } from "./MessageAttachmentView.js";
import { MessageEmbedUdt } from "./MessageEmbedUdt.js";
import { ReactionView } from "./ReactionView.js";
import { MessageActivityView } from "./MessageActivityView.js";
import { IntegrationApplicationView } from "./IntegrationApplicationView.js";
import { MessageReferenceView } from "./MessageReferenceView.js";
import { MessageSnapshotView } from "./MessageSnapshotView.js";
import { MessageCallView } from "./MessageCallView.js";
import { MessageInteractionMetadataView } from "./MessageInteractionMetadataView.js";
import { SelectMenuResolved } from "./SelectMenuResolved.js";
import { ChannelView } from "./ChannelView.js";
import { MessageRoleSubscriptionView } from "./MessageRoleSubscriptionView.js";
import { MessagePurchaseNotificationView } from "./MessagePurchaseNotificationView.js";
import { MessageGiftInfoView } from "./MessageGiftInfoView.js";
import { IMessageComponent } from "./IMessageComponent.js";
import { MessageStickerItem } from "./MessageStickerItem.js";
import { MessageStickerView } from "./MessageStickerView.js";
import { MessagePollView } from "./MessagePollView.js";
import { MessageSoundboardSoundView } from "./MessageSoundboardSoundView.js";

export class MessageView {
    messageId: string | null;
    channelId: string | null;
    partyId: string | null;
    author: UserView | null;
    content: string | null;
    sentAt: Date;
    modifiedAt: Date | null;
    tts: boolean;
    mentionEveryone: boolean;
    mentionUsers: (string | null)[] | null;
    mentionRoles: (string | null)[] | null;
    mentionChannels: (string | null)[] | null;
    attachments: (MessageAttachmentView | null)[] | null;
    embeds: (MessageEmbedUdt | null)[] | null;
    reactions: (ReactionView | null)[] | null;
    dedupId: string | null;
    pinned: boolean;
    webhookId: string | null;
    type: MessageType;
    activity: MessageActivityView | null;
    application: IntegrationApplicationView | null;
    flags: number;
    messageReferences: (MessageReferenceView | null)[] | null;
    referencedMessages: (MessageView | null)[] | null;
    messageSnapshots: (MessageSnapshotView | null)[] | null;
    call: MessageCallView | null;
    interactionMetadata: MessageInteractionMetadataView | null;
    resolved: SelectMenuResolved | null;
    thread: ChannelView | null;
    roleSubscriptionData: MessageRoleSubscriptionView | null;
    purchaseNotification: MessagePurchaseNotificationView | null;
    giftInfo: MessageGiftInfoView | null;
    components: (IMessageComponent | null)[] | null;
    stickerItems: (MessageStickerItem | null)[] | null;
    stickers: (MessageStickerView | null)[] | null;
    poll: MessagePollView | null;
    changelogId: string | null;
    soundboardSounds: (MessageSoundboardSoundView | null)[] | null;
    clanId: string | null;

    constructor() {
        this.messageId = null;
        this.channelId = null;
        this.partyId = null;
        this.author = null;
        this.content = null;
        this.sentAt = new Date(0);
        this.modifiedAt = null;
        this.tts = false;
        this.mentionEveryone = false;
        this.mentionUsers = null;
        this.mentionRoles = null;
        this.mentionChannels = null;
        this.attachments = null;
        this.embeds = null;
        this.reactions = null;
        this.dedupId = null;
        this.pinned = false;
        this.webhookId = null;
        this.type = 0;
        this.activity = null;
        this.application = null;
        this.flags = 0;
        this.messageReferences = null;
        this.referencedMessages = null;
        this.messageSnapshots = null;
        this.call = null;
        this.interactionMetadata = null;
        this.resolved = null;
        this.thread = null;
        this.roleSubscriptionData = null;
        this.purchaseNotification = null;
        this.giftInfo = null;
        this.components = null;
        this.stickerItems = null;
        this.stickers = null;
        this.poll = null;
        this.changelogId = null;
        this.soundboardSounds = null;
        this.clanId = null;

    }

    static serialize(value: MessageView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(39);
        writer.writeString(value.messageId);
        writer.writeString(value.channelId);
        writer.writeString(value.partyId);
        UserView.serializeCore(writer, value.author);
        writer.writeString(value.content);
        writer.writeDate(value.sentAt);
        writer.writeNullableDate(value.modifiedAt);
        writer.writeBoolean(value.tts);
        writer.writeBoolean(value.mentionEveryone);
        writer.writeArray(value.mentionUsers, (writer, x) => writer.writeString(x));
        writer.writeArray(value.mentionRoles, (writer, x) => writer.writeString(x));
        writer.writeArray(value.mentionChannels, (writer, x) => writer.writeString(x));
        writer.writeArray(value.attachments, (writer, x) => MessageAttachmentView.serializeCore(writer, x));
        writer.writeArray(value.embeds, (writer, x) => MessageEmbedUdt.serializeCore(writer, x));
        writer.writeArray(value.reactions, (writer, x) => ReactionView.serializeCore(writer, x));
        writer.writeString(value.dedupId);
        writer.writeBoolean(value.pinned);
        writer.writeString(value.webhookId);
        writer.writeInt32(value.type);
        MessageActivityView.serializeCore(writer, value.activity);
        IntegrationApplicationView.serializeCore(writer, value.application);
        writer.writeInt32(value.flags);
        writer.writeArray(value.messageReferences, (writer, x) => MessageReferenceView.serializeCore(writer, x));
        writer.writeArray(value.referencedMessages, (writer, x) => MessageView.serializeCore(writer, x));
        writer.writeArray(value.messageSnapshots, (writer, x) => MessageSnapshotView.serializeCore(writer, x));
        MessageCallView.serializeCore(writer, value.call);
        MessageInteractionMetadataView.serializeCore(writer, value.interactionMetadata);
        SelectMenuResolved.serializeCore(writer, value.resolved);
        ChannelView.serializeCore(writer, value.thread);
        MessageRoleSubscriptionView.serializeCore(writer, value.roleSubscriptionData);
        MessagePurchaseNotificationView.serializeCore(writer, value.purchaseNotification);
        MessageGiftInfoView.serializeCore(writer, value.giftInfo);
        writer.writeArray(value.components, (writer, x) => IMessageComponent.serializeCore(writer, x));
        writer.writeArray(value.stickerItems, (writer, x) => MessageStickerItem.serializeCore(writer, x));
        writer.writeArray(value.stickers, (writer, x) => MessageStickerView.serializeCore(writer, x));
        MessagePollView.serializeCore(writer, value.poll);
        writer.writeString(value.changelogId);
        writer.writeArray(value.soundboardSounds, (writer, x) => MessageSoundboardSoundView.serializeCore(writer, x));
        writer.writeString(value.clanId);

    }

    static serializeArray(value: (MessageView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageView();
        if (count == 39) {
            value.messageId = reader.readString();
            value.channelId = reader.readString();
            value.partyId = reader.readString();
            value.author = UserView.deserializeCore(reader);
            value.content = reader.readString();
            value.sentAt = reader.readDate();
            value.modifiedAt = reader.readNullableDate();
            value.tts = reader.readBoolean();
            value.mentionEveryone = reader.readBoolean();
            value.mentionUsers = reader.readArray(reader => reader.readString());
            value.mentionRoles = reader.readArray(reader => reader.readString());
            value.mentionChannels = reader.readArray(reader => reader.readString());
            value.attachments = reader.readArray(reader => MessageAttachmentView.deserializeCore(reader));
            value.embeds = reader.readArray(reader => MessageEmbedUdt.deserializeCore(reader));
            value.reactions = reader.readArray(reader => ReactionView.deserializeCore(reader));
            value.dedupId = reader.readString();
            value.pinned = reader.readBoolean();
            value.webhookId = reader.readString();
            value.type = reader.readInt32();
            value.activity = MessageActivityView.deserializeCore(reader);
            value.application = IntegrationApplicationView.deserializeCore(reader);
            value.flags = reader.readInt32();
            value.messageReferences = reader.readArray(reader => MessageReferenceView.deserializeCore(reader));
            value.referencedMessages = reader.readArray(reader => MessageView.deserializeCore(reader));
            value.messageSnapshots = reader.readArray(reader => MessageSnapshotView.deserializeCore(reader));
            value.call = MessageCallView.deserializeCore(reader);
            value.interactionMetadata = MessageInteractionMetadataView.deserializeCore(reader);
            value.resolved = SelectMenuResolved.deserializeCore(reader);
            value.thread = ChannelView.deserializeCore(reader);
            value.roleSubscriptionData = MessageRoleSubscriptionView.deserializeCore(reader);
            value.purchaseNotification = MessagePurchaseNotificationView.deserializeCore(reader);
            value.giftInfo = MessageGiftInfoView.deserializeCore(reader);
            value.components = reader.readArray(reader => IMessageComponent.deserializeCore(reader));
            value.stickerItems = reader.readArray(reader => MessageStickerItem.deserializeCore(reader));
            value.stickers = reader.readArray(reader => MessageStickerView.deserializeCore(reader));
            value.poll = MessagePollView.deserializeCore(reader);
            value.changelogId = reader.readString();
            value.soundboardSounds = reader.readArray(reader => MessageSoundboardSoundView.deserializeCore(reader));
            value.clanId = reader.readString();

        }
        else if (count > 39) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.messageId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;
            value.partyId = reader.readString(); if (count == 3) return value;
            value.author = UserView.deserializeCore(reader); if (count == 4) return value;
            value.content = reader.readString(); if (count == 5) return value;
            value.sentAt = reader.readDate(); if (count == 6) return value;
            value.modifiedAt = reader.readNullableDate(); if (count == 7) return value;
            value.tts = reader.readBoolean(); if (count == 8) return value;
            value.mentionEveryone = reader.readBoolean(); if (count == 9) return value;
            value.mentionUsers = reader.readArray(reader => reader.readString()); if (count == 10) return value;
            value.mentionRoles = reader.readArray(reader => reader.readString()); if (count == 11) return value;
            value.mentionChannels = reader.readArray(reader => reader.readString()); if (count == 12) return value;
            value.attachments = reader.readArray(reader => MessageAttachmentView.deserializeCore(reader)); if (count == 13) return value;
            value.embeds = reader.readArray(reader => MessageEmbedUdt.deserializeCore(reader)); if (count == 14) return value;
            value.reactions = reader.readArray(reader => ReactionView.deserializeCore(reader)); if (count == 15) return value;
            value.dedupId = reader.readString(); if (count == 16) return value;
            value.pinned = reader.readBoolean(); if (count == 17) return value;
            value.webhookId = reader.readString(); if (count == 18) return value;
            value.type = reader.readInt32(); if (count == 19) return value;
            value.activity = MessageActivityView.deserializeCore(reader); if (count == 20) return value;
            value.application = IntegrationApplicationView.deserializeCore(reader); if (count == 21) return value;
            value.flags = reader.readInt32(); if (count == 22) return value;
            value.messageReferences = reader.readArray(reader => MessageReferenceView.deserializeCore(reader)); if (count == 23) return value;
            value.referencedMessages = reader.readArray(reader => MessageView.deserializeCore(reader)); if (count == 24) return value;
            value.messageSnapshots = reader.readArray(reader => MessageSnapshotView.deserializeCore(reader)); if (count == 25) return value;
            value.call = MessageCallView.deserializeCore(reader); if (count == 26) return value;
            value.interactionMetadata = MessageInteractionMetadataView.deserializeCore(reader); if (count == 27) return value;
            value.resolved = SelectMenuResolved.deserializeCore(reader); if (count == 28) return value;
            value.thread = ChannelView.deserializeCore(reader); if (count == 29) return value;
            value.roleSubscriptionData = MessageRoleSubscriptionView.deserializeCore(reader); if (count == 30) return value;
            value.purchaseNotification = MessagePurchaseNotificationView.deserializeCore(reader); if (count == 31) return value;
            value.giftInfo = MessageGiftInfoView.deserializeCore(reader); if (count == 32) return value;
            value.components = reader.readArray(reader => IMessageComponent.deserializeCore(reader)); if (count == 33) return value;
            value.stickerItems = reader.readArray(reader => MessageStickerItem.deserializeCore(reader)); if (count == 34) return value;
            value.stickers = reader.readArray(reader => MessageStickerView.deserializeCore(reader)); if (count == 35) return value;
            value.poll = MessagePollView.deserializeCore(reader); if (count == 36) return value;
            value.changelogId = reader.readString(); if (count == 37) return value;
            value.soundboardSounds = reader.readArray(reader => MessageSoundboardSoundView.deserializeCore(reader)); if (count == 38) return value;
            value.clanId = reader.readString(); if (count == 39) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageView | null)[] | null {
        return reader.readArray(reader => MessageView.deserializeCore(reader));
    }
}
