import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ClanAccessType } from "./ClanAccessType.js";
import { UserView } from "./UserView.js";
import { AssetView } from "./AssetView.js";
import { ClanRoleView } from "./ClanRoleView.js";
import { EmoteView } from "./EmoteView.js";

export class ClanView {
    clanId: string | null;
    owner: UserView | null;
    description: string | null;
    name: string | null;
    icon: AssetView | null;
    features: string | null;
    roles: Map<string | null, ClanRoleView | null> | null;
    establishedAt: Date | null;
    myRoles: (string | null)[] | null;
    accessType: ClanAccessType;
    bannerType: number;
    bannerColour1: number;
    bannerColour2: number;
    bannerAssetId: string | null;
    bannerUrl: string | null;
    emotes: (EmoteView | null)[] | null;
    defaultMessageNotifications: number;

    constructor() {
        this.clanId = null;
        this.owner = null;
        this.description = null;
        this.name = null;
        this.icon = null;
        this.features = null;
        this.roles = null;
        this.establishedAt = null;
        this.myRoles = null;
        this.accessType = 0;
        this.bannerType = 0;
        this.bannerColour1 = 0;
        this.bannerColour2 = 0;
        this.bannerAssetId = null;
        this.bannerUrl = null;
        this.emotes = null;
        this.defaultMessageNotifications = 0;

    }

    static serialize(value: ClanView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(17);
        writer.writeString(value.clanId);
        UserView.serializeCore(writer, value.owner);
        writer.writeString(value.description);
        writer.writeString(value.name);
        AssetView.serializeCore(writer, value.icon);
        writer.writeString(value.features);
        writer.writeMap(value.roles, (writer, x) => writer.writeString(x), (writer, x) => ClanRoleView.serializeCore(writer, x));
        writer.writeNullableDate(value.establishedAt);
        writer.writeArray(value.myRoles, (writer, x) => writer.writeString(x));
        writer.writeInt32(value.accessType);
        writer.writeInt32(value.bannerType);
        writer.writeUint32(value.bannerColour1);
        writer.writeUint32(value.bannerColour2);
        writer.writeString(value.bannerAssetId);
        writer.writeString(value.bannerUrl);
        writer.writeArray(value.emotes, (writer, x) => EmoteView.serializeCore(writer, x));
        writer.writeInt32(value.defaultMessageNotifications);

    }

    static serializeArray(value: (ClanView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanView();
        if (count == 17) {
            value.clanId = reader.readString();
            value.owner = UserView.deserializeCore(reader);
            value.description = reader.readString();
            value.name = reader.readString();
            value.icon = AssetView.deserializeCore(reader);
            value.features = reader.readString();
            value.roles = reader.readMap(reader => reader.readString(), reader => ClanRoleView.deserializeCore(reader));
            value.establishedAt = reader.readNullableDate();
            value.myRoles = reader.readArray(reader => reader.readString());
            value.accessType = reader.readInt32();
            value.bannerType = reader.readInt32();
            value.bannerColour1 = reader.readUint32();
            value.bannerColour2 = reader.readUint32();
            value.bannerAssetId = reader.readString();
            value.bannerUrl = reader.readString();
            value.emotes = reader.readArray(reader => EmoteView.deserializeCore(reader));
            value.defaultMessageNotifications = reader.readInt32();

        }
        else if (count > 17) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.clanId = reader.readString(); if (count == 1) return value;
            value.owner = UserView.deserializeCore(reader); if (count == 2) return value;
            value.description = reader.readString(); if (count == 3) return value;
            value.name = reader.readString(); if (count == 4) return value;
            value.icon = AssetView.deserializeCore(reader); if (count == 5) return value;
            value.features = reader.readString(); if (count == 6) return value;
            value.roles = reader.readMap(reader => reader.readString(), reader => ClanRoleView.deserializeCore(reader)); if (count == 7) return value;
            value.establishedAt = reader.readNullableDate(); if (count == 8) return value;
            value.myRoles = reader.readArray(reader => reader.readString()); if (count == 9) return value;
            value.accessType = reader.readInt32(); if (count == 10) return value;
            value.bannerType = reader.readInt32(); if (count == 11) return value;
            value.bannerColour1 = reader.readUint32(); if (count == 12) return value;
            value.bannerColour2 = reader.readUint32(); if (count == 13) return value;
            value.bannerAssetId = reader.readString(); if (count == 14) return value;
            value.bannerUrl = reader.readString(); if (count == 15) return value;
            value.emotes = reader.readArray(reader => EmoteView.deserializeCore(reader)); if (count == 16) return value;
            value.defaultMessageNotifications = reader.readInt32(); if (count == 17) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanView | null)[] | null {
        return reader.readArray(reader => ClanView.deserializeCore(reader));
    }
}
