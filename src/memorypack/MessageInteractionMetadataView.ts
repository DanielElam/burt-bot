import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { UserView } from "./UserView.js";

export class MessageInteractionMetadataView {
    id: string | null;
    type: number;
    name: string | null;
    commandType: number | null;
    ephemeralityReason: number | null;
    user: UserView | null;
    authorizingIntegrationOwners: Map<number, string | null> | null;
    originalResponseMessageId: string | null;
    interactedMessageId: string | null;
    triggeringInteractionMetadata: MessageInteractionMetadataView | null;
    targetUser: UserView | null;
    targetMessageId: string | null;

    constructor() {
        this.id = null;
        this.type = 0;
        this.name = null;
        this.commandType = null;
        this.ephemeralityReason = null;
        this.user = null;
        this.authorizingIntegrationOwners = null;
        this.originalResponseMessageId = null;
        this.interactedMessageId = null;
        this.triggeringInteractionMetadata = null;
        this.targetUser = null;
        this.targetMessageId = null;

    }

    static serialize(value: MessageInteractionMetadataView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageInteractionMetadataView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(12);
        writer.writeString(value.id);
        writer.writeInt32(value.type);
        writer.writeString(value.name);
        writer.writeNullableInt32(value.commandType);
        writer.writeNullableInt32(value.ephemeralityReason);
        UserView.serializeCore(writer, value.user);
        writer.writeMap(value.authorizingIntegrationOwners, (writer, x) => writer.writeInt32(x), (writer, x) => writer.writeString(x));
        writer.writeString(value.originalResponseMessageId);
        writer.writeString(value.interactedMessageId);
        MessageInteractionMetadataView.serializeCore(writer, value.triggeringInteractionMetadata);
        UserView.serializeCore(writer, value.targetUser);
        writer.writeString(value.targetMessageId);

    }

    static serializeArray(value: (MessageInteractionMetadataView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageInteractionMetadataView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageInteractionMetadataView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageInteractionMetadataView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageInteractionMetadataView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageInteractionMetadataView();
        if (count == 12) {
            value.id = reader.readString();
            value.type = reader.readInt32();
            value.name = reader.readString();
            value.commandType = reader.readNullableInt32();
            value.ephemeralityReason = reader.readNullableInt32();
            value.user = UserView.deserializeCore(reader);
            value.authorizingIntegrationOwners = reader.readMap(reader => reader.readInt32(), reader => reader.readString());
            value.originalResponseMessageId = reader.readString();
            value.interactedMessageId = reader.readString();
            value.triggeringInteractionMetadata = MessageInteractionMetadataView.deserializeCore(reader);
            value.targetUser = UserView.deserializeCore(reader);
            value.targetMessageId = reader.readString();

        }
        else if (count > 12) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.id = reader.readString(); if (count == 1) return value;
            value.type = reader.readInt32(); if (count == 2) return value;
            value.name = reader.readString(); if (count == 3) return value;
            value.commandType = reader.readNullableInt32(); if (count == 4) return value;
            value.ephemeralityReason = reader.readNullableInt32(); if (count == 5) return value;
            value.user = UserView.deserializeCore(reader); if (count == 6) return value;
            value.authorizingIntegrationOwners = reader.readMap(reader => reader.readInt32(), reader => reader.readString()); if (count == 7) return value;
            value.originalResponseMessageId = reader.readString(); if (count == 8) return value;
            value.interactedMessageId = reader.readString(); if (count == 9) return value;
            value.triggeringInteractionMetadata = MessageInteractionMetadataView.deserializeCore(reader); if (count == 10) return value;
            value.targetUser = UserView.deserializeCore(reader); if (count == 11) return value;
            value.targetMessageId = reader.readString(); if (count == 12) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageInteractionMetadataView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageInteractionMetadataView | null)[] | null {
        return reader.readArray(reader => MessageInteractionMetadataView.deserializeCore(reader));
    }
}
