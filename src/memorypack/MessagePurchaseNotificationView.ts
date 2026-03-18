import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ClanProductPurchaseView } from "./ClanProductPurchaseView.js";

export class MessagePurchaseNotificationView {
    type: number;
    clanProductPurchase: ClanProductPurchaseView | null;

    constructor() {
        this.type = 0;
        this.clanProductPurchase = null;

    }

    static serialize(value: MessagePurchaseNotificationView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: MessagePurchaseNotificationView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeInt32(value.type);
        ClanProductPurchaseView.serializeCore(writer, value.clanProductPurchase);

    }

    static serializeArray(value: (MessagePurchaseNotificationView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (MessagePurchaseNotificationView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => MessagePurchaseNotificationView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): MessagePurchaseNotificationView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): MessagePurchaseNotificationView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new MessagePurchaseNotificationView();
        if (count == 2) {
            value.type = reader.readInt32();
            value.clanProductPurchase = ClanProductPurchaseView.deserializeCore(reader);

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.type = reader.readInt32(); if (count == 1) return value;
            value.clanProductPurchase = ClanProductPurchaseView.deserializeCore(reader); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (MessagePurchaseNotificationView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (MessagePurchaseNotificationView | null)[] | null {
        return reader.readArray(reader => MessagePurchaseNotificationView.deserializeCore(reader));
    }
}
