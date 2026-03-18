import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class MessageRoleSubscriptionView {
    roleSubscriptionListingId: string | null;
    tierName: string | null;
    totalMonthsSubscribed: number;
    isRenewal: boolean;

    constructor() {
        this.roleSubscriptionListingId = null;
        this.tierName = null;
        this.totalMonthsSubscribed = 0;
        this.isRenewal = false;

    }

    static serialize(value: MessageRoleSubscriptionView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessageRoleSubscriptionView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.roleSubscriptionListingId);
        writer.writeString(value.tierName);
        writer.writeInt32(value.totalMonthsSubscribed);
        writer.writeBoolean(value.isRenewal);

    }

    static serializeArray(value: (MessageRoleSubscriptionView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessageRoleSubscriptionView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessageRoleSubscriptionView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessageRoleSubscriptionView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessageRoleSubscriptionView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessageRoleSubscriptionView();
        if (count == 4) {
            value.roleSubscriptionListingId = reader.readString();
            value.tierName = reader.readString();
            value.totalMonthsSubscribed = reader.readInt32();
            value.isRenewal = reader.readBoolean();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.roleSubscriptionListingId = reader.readString(); if (count == 1) return value;
            value.tierName = reader.readString(); if (count == 2) return value;
            value.totalMonthsSubscribed = reader.readInt32(); if (count == 3) return value;
            value.isRenewal = reader.readBoolean(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessageRoleSubscriptionView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessageRoleSubscriptionView | null)[] | null {
        return reader.readArray(reader => MessageRoleSubscriptionView.deserializeCore(reader));
    }
}
