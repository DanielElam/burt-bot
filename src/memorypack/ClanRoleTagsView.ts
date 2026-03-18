import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ClanRoleTagsView {
    botId: string | null;
    integrationId: string | null;
    premiumSubscriber: boolean | null;
    subscriptionListingId: string | null;
    availableForPurchase: boolean | null;
    clanConnections: boolean | null;

    constructor() {
        this.botId = null;
        this.integrationId = null;
        this.premiumSubscriber = null;
        this.subscriptionListingId = null;
        this.availableForPurchase = null;
        this.clanConnections = null;

    }

    static serialize(value: ClanRoleTagsView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanRoleTagsView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeString(value.botId);
        writer.writeString(value.integrationId);
        writer.writeNullableBoolean(value.premiumSubscriber);
        writer.writeString(value.subscriptionListingId);
        writer.writeNullableBoolean(value.availableForPurchase);
        writer.writeNullableBoolean(value.clanConnections);

    }

    static serializeArray(value: (ClanRoleTagsView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanRoleTagsView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanRoleTagsView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanRoleTagsView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanRoleTagsView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanRoleTagsView();
        if (count == 6) {
            value.botId = reader.readString();
            value.integrationId = reader.readString();
            value.premiumSubscriber = reader.readNullableBoolean();
            value.subscriptionListingId = reader.readString();
            value.availableForPurchase = reader.readNullableBoolean();
            value.clanConnections = reader.readNullableBoolean();

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.botId = reader.readString(); if (count == 1) return value;
            value.integrationId = reader.readString(); if (count == 2) return value;
            value.premiumSubscriber = reader.readNullableBoolean(); if (count == 3) return value;
            value.subscriptionListingId = reader.readString(); if (count == 4) return value;
            value.availableForPurchase = reader.readNullableBoolean(); if (count == 5) return value;
            value.clanConnections = reader.readNullableBoolean(); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanRoleTagsView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanRoleTagsView | null)[] | null {
        return reader.readArray(reader => ClanRoleTagsView.deserializeCore(reader));
    }
}
