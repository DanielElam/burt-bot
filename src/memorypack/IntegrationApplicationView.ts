import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ApplicationType } from "./ApplicationType.js";
import { AssetView } from "./AssetView.js";
import { UserView } from "./UserView.js";
import { ApplicationSkuView } from "./ApplicationSkuView.js";

export class IntegrationApplicationView {
    id: string | null;
    name: string | null;
    description: string | null;
    icon: string | null;
    cover: AssetView | null;
    splash: AssetView | null;
    type: ApplicationType;
    primarySkuId: string | null;
    bot: UserView | null;
    deeplinkUri: string | null;
    thirdPartySkus: (ApplicationSkuView | null)[] | null;
    roleConnectionsVerificationUrl: string | null;
    isVerified: boolean;
    isDiscoverable: boolean;
    isMonetised: boolean;

    constructor() {
        this.id = null;
        this.name = null;
        this.description = null;
        this.icon = null;
        this.cover = null;
        this.splash = null;
        this.type = 0;
        this.primarySkuId = null;
        this.bot = null;
        this.deeplinkUri = null;
        this.thirdPartySkus = null;
        this.roleConnectionsVerificationUrl = null;
        this.isVerified = false;
        this.isDiscoverable = false;
        this.isMonetised = false;

    }

    static serialize(value: IntegrationApplicationView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: IntegrationApplicationView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(15);
        writer.writeString(value.id);
        writer.writeString(value.name);
        writer.writeString(value.description);
        writer.writeString(value.icon);
        AssetView.serializeCore(writer, value.cover);
        AssetView.serializeCore(writer, value.splash);
        writer.writeInt32(value.type);
        writer.writeString(value.primarySkuId);
        UserView.serializeCore(writer, value.bot);
        writer.writeString(value.deeplinkUri);
        writer.writeArray(value.thirdPartySkus, (writer, x) => ApplicationSkuView.serializeCore(writer, x));
        writer.writeString(value.roleConnectionsVerificationUrl);
        writer.writeBoolean(value.isVerified);
        writer.writeBoolean(value.isDiscoverable);
        writer.writeBoolean(value.isMonetised);

    }

    static serializeArray(value: (IntegrationApplicationView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (IntegrationApplicationView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => IntegrationApplicationView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): IntegrationApplicationView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): IntegrationApplicationView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new IntegrationApplicationView();
        if (count == 15) {
            value.id = reader.readString();
            value.name = reader.readString();
            value.description = reader.readString();
            value.icon = reader.readString();
            value.cover = AssetView.deserializeCore(reader);
            value.splash = AssetView.deserializeCore(reader);
            value.type = reader.readInt32();
            value.primarySkuId = reader.readString();
            value.bot = UserView.deserializeCore(reader);
            value.deeplinkUri = reader.readString();
            value.thirdPartySkus = reader.readArray(reader => ApplicationSkuView.deserializeCore(reader));
            value.roleConnectionsVerificationUrl = reader.readString();
            value.isVerified = reader.readBoolean();
            value.isDiscoverable = reader.readBoolean();
            value.isMonetised = reader.readBoolean();

        }
        else if (count > 15) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.id = reader.readString(); if (count == 1) return value;
            value.name = reader.readString(); if (count == 2) return value;
            value.description = reader.readString(); if (count == 3) return value;
            value.icon = reader.readString(); if (count == 4) return value;
            value.cover = AssetView.deserializeCore(reader); if (count == 5) return value;
            value.splash = AssetView.deserializeCore(reader); if (count == 6) return value;
            value.type = reader.readInt32(); if (count == 7) return value;
            value.primarySkuId = reader.readString(); if (count == 8) return value;
            value.bot = UserView.deserializeCore(reader); if (count == 9) return value;
            value.deeplinkUri = reader.readString(); if (count == 10) return value;
            value.thirdPartySkus = reader.readArray(reader => ApplicationSkuView.deserializeCore(reader)); if (count == 11) return value;
            value.roleConnectionsVerificationUrl = reader.readString(); if (count == 12) return value;
            value.isVerified = reader.readBoolean(); if (count == 13) return value;
            value.isDiscoverable = reader.readBoolean(); if (count == 14) return value;
            value.isMonetised = reader.readBoolean(); if (count == 15) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (IntegrationApplicationView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (IntegrationApplicationView | null)[] | null {
        return reader.readArray(reader => IntegrationApplicationView.deserializeCore(reader));
    }
}
