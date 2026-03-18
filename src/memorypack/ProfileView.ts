import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ProfileView {
    displayName: string | null;
    outfitId: string | null;
    avatarDecorationId: string | null;
    nameplateId: string | null;
    profileEffectId: string | null;
    primaryColour: number;
    accentColour: number;
    blurb: string | null;
    profilePictureAssetId: string | null;
    profilePictureUrl: string | null;
    bannerType: number;
    bannerColour1: number;
    bannerColour2: number;
    bannerAssetId: string | null;
    bannerUrl: string | null;

    constructor() {
        this.displayName = null;
        this.outfitId = null;
        this.avatarDecorationId = null;
        this.nameplateId = null;
        this.profileEffectId = null;
        this.primaryColour = 0;
        this.accentColour = 0;
        this.blurb = null;
        this.profilePictureAssetId = null;
        this.profilePictureUrl = null;
        this.bannerType = 0;
        this.bannerColour1 = 0;
        this.bannerColour2 = 0;
        this.bannerAssetId = null;
        this.bannerUrl = null;

    }

    static serialize(value: ProfileView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ProfileView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(15);
        writer.writeString(value.displayName);
        writer.writeString(value.outfitId);
        writer.writeString(value.avatarDecorationId);
        writer.writeString(value.nameplateId);
        writer.writeString(value.profileEffectId);
        writer.writeUint32(value.primaryColour);
        writer.writeUint32(value.accentColour);
        writer.writeString(value.blurb);
        writer.writeString(value.profilePictureAssetId);
        writer.writeString(value.profilePictureUrl);
        writer.writeInt32(value.bannerType);
        writer.writeUint32(value.bannerColour1);
        writer.writeUint32(value.bannerColour2);
        writer.writeString(value.bannerAssetId);
        writer.writeString(value.bannerUrl);

    }

    static serializeArray(value: (ProfileView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ProfileView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ProfileView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ProfileView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ProfileView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ProfileView();
        if (count == 15) {
            value.displayName = reader.readString();
            value.outfitId = reader.readString();
            value.avatarDecorationId = reader.readString();
            value.nameplateId = reader.readString();
            value.profileEffectId = reader.readString();
            value.primaryColour = reader.readUint32();
            value.accentColour = reader.readUint32();
            value.blurb = reader.readString();
            value.profilePictureAssetId = reader.readString();
            value.profilePictureUrl = reader.readString();
            value.bannerType = reader.readInt32();
            value.bannerColour1 = reader.readUint32();
            value.bannerColour2 = reader.readUint32();
            value.bannerAssetId = reader.readString();
            value.bannerUrl = reader.readString();

        }
        else if (count > 15) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.displayName = reader.readString(); if (count == 1) return value;
            value.outfitId = reader.readString(); if (count == 2) return value;
            value.avatarDecorationId = reader.readString(); if (count == 3) return value;
            value.nameplateId = reader.readString(); if (count == 4) return value;
            value.profileEffectId = reader.readString(); if (count == 5) return value;
            value.primaryColour = reader.readUint32(); if (count == 6) return value;
            value.accentColour = reader.readUint32(); if (count == 7) return value;
            value.blurb = reader.readString(); if (count == 8) return value;
            value.profilePictureAssetId = reader.readString(); if (count == 9) return value;
            value.profilePictureUrl = reader.readString(); if (count == 10) return value;
            value.bannerType = reader.readInt32(); if (count == 11) return value;
            value.bannerColour1 = reader.readUint32(); if (count == 12) return value;
            value.bannerColour2 = reader.readUint32(); if (count == 13) return value;
            value.bannerAssetId = reader.readString(); if (count == 14) return value;
            value.bannerUrl = reader.readString(); if (count == 15) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ProfileView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ProfileView | null)[] | null {
        return reader.readArray(reader => ProfileView.deserializeCore(reader));
    }
}
