import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ClanRoleFlags } from "./ClanRoleFlags.js";
import { ClanRoleColoursView } from "./ClanRoleColoursView.js";
import { AssetView } from "./AssetView.js";
import { ClanRoleTagsView } from "./ClanRoleTagsView.js";

export class ClanRoleView {
    name: string | null;
    description: string | null;
    colours: ClanRoleColoursView | null;
    hoist: boolean;
    iconAsset: AssetView | null;
    unicodeEmoji: string | null;
    position: number;
    permissions: string | null;
    managed: boolean;
    mentionable: boolean;
    tags: ClanRoleTagsView | null;
    flags: ClanRoleFlags;

    constructor() {
        this.name = null;
        this.description = null;
        this.colours = null;
        this.hoist = false;
        this.iconAsset = null;
        this.unicodeEmoji = null;
        this.position = 0;
        this.permissions = null;
        this.managed = false;
        this.mentionable = false;
        this.tags = null;
        this.flags = 0;

    }

    static serialize(value: ClanRoleView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClanRoleView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(12);
        writer.writeString(value.name);
        writer.writeString(value.description);
        ClanRoleColoursView.serializeCore(writer, value.colours);
        writer.writeBoolean(value.hoist);
        AssetView.serializeCore(writer, value.iconAsset);
        writer.writeString(value.unicodeEmoji);
        writer.writeInt32(value.position);
        writer.writeString(value.permissions);
        writer.writeBoolean(value.managed);
        writer.writeBoolean(value.mentionable);
        ClanRoleTagsView.serializeCore(writer, value.tags);
        writer.writeInt32(value.flags);

    }

    static serializeArray(value: (ClanRoleView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClanRoleView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClanRoleView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClanRoleView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClanRoleView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClanRoleView();
        if (count == 12) {
            value.name = reader.readString();
            value.description = reader.readString();
            value.colours = ClanRoleColoursView.deserializeCore(reader);
            value.hoist = reader.readBoolean();
            value.iconAsset = AssetView.deserializeCore(reader);
            value.unicodeEmoji = reader.readString();
            value.position = reader.readInt32();
            value.permissions = reader.readString();
            value.managed = reader.readBoolean();
            value.mentionable = reader.readBoolean();
            value.tags = ClanRoleTagsView.deserializeCore(reader);
            value.flags = reader.readInt32();

        }
        else if (count > 12) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.name = reader.readString(); if (count == 1) return value;
            value.description = reader.readString(); if (count == 2) return value;
            value.colours = ClanRoleColoursView.deserializeCore(reader); if (count == 3) return value;
            value.hoist = reader.readBoolean(); if (count == 4) return value;
            value.iconAsset = AssetView.deserializeCore(reader); if (count == 5) return value;
            value.unicodeEmoji = reader.readString(); if (count == 6) return value;
            value.position = reader.readInt32(); if (count == 7) return value;
            value.permissions = reader.readString(); if (count == 8) return value;
            value.managed = reader.readBoolean(); if (count == 9) return value;
            value.mentionable = reader.readBoolean(); if (count == 10) return value;
            value.tags = ClanRoleTagsView.deserializeCore(reader); if (count == 11) return value;
            value.flags = reader.readInt32(); if (count == 12) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClanRoleView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClanRoleView | null)[] | null {
        return reader.readArray(reader => ClanRoleView.deserializeCore(reader));
    }
}
