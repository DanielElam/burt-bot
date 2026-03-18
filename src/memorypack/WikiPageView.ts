import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { WikiPageType } from "./WikiPageType.js";
import { AssetView } from "./AssetView.js";
import { EmoteView } from "./EmoteView.js";

export class WikiPageView {
    pageId: string | null;
    title: string | null;
    contentJson: string | null;
    pageType: WikiPageType;
    channelId: string | null;
    clanId: string | null;
    parentPageId: string | null;
    description: string | null;
    icon: AssetView | null;
    iconEmote: EmoteView | null;
    cover: AssetView | null;
    coverPosX: number;
    coverPosY: number;

    constructor() {
        this.pageId = null;
        this.title = null;
        this.contentJson = null;
        this.pageType = 0;
        this.channelId = null;
        this.clanId = null;
        this.parentPageId = null;
        this.description = null;
        this.icon = null;
        this.iconEmote = null;
        this.cover = null;
        this.coverPosX = 0;
        this.coverPosY = 0;

    }

    static serialize(value: WikiPageView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: WikiPageView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(13);
        writer.writeString(value.pageId);
        writer.writeString(value.title);
        writer.writeString(value.contentJson);
        writer.writeInt32(value.pageType);
        writer.writeString(value.channelId);
        writer.writeString(value.clanId);
        writer.writeString(value.parentPageId);
        writer.writeString(value.description);
        AssetView.serializeCore(writer, value.icon);
        EmoteView.serializeCore(writer, value.iconEmote);
        AssetView.serializeCore(writer, value.cover);
        writer.writeFloat32(value.coverPosX);
        writer.writeFloat32(value.coverPosY);

    }

    static serializeArray(value: (WikiPageView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (WikiPageView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => WikiPageView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): WikiPageView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): WikiPageView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new WikiPageView();
        if (count == 13) {
            value.pageId = reader.readString();
            value.title = reader.readString();
            value.contentJson = reader.readString();
            value.pageType = reader.readInt32();
            value.channelId = reader.readString();
            value.clanId = reader.readString();
            value.parentPageId = reader.readString();
            value.description = reader.readString();
            value.icon = AssetView.deserializeCore(reader);
            value.iconEmote = EmoteView.deserializeCore(reader);
            value.cover = AssetView.deserializeCore(reader);
            value.coverPosX = reader.readFloat32();
            value.coverPosY = reader.readFloat32();

        }
        else if (count > 13) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.pageId = reader.readString(); if (count == 1) return value;
            value.title = reader.readString(); if (count == 2) return value;
            value.contentJson = reader.readString(); if (count == 3) return value;
            value.pageType = reader.readInt32(); if (count == 4) return value;
            value.channelId = reader.readString(); if (count == 5) return value;
            value.clanId = reader.readString(); if (count == 6) return value;
            value.parentPageId = reader.readString(); if (count == 7) return value;
            value.description = reader.readString(); if (count == 8) return value;
            value.icon = AssetView.deserializeCore(reader); if (count == 9) return value;
            value.iconEmote = EmoteView.deserializeCore(reader); if (count == 10) return value;
            value.cover = AssetView.deserializeCore(reader); if (count == 11) return value;
            value.coverPosX = reader.readFloat32(); if (count == 12) return value;
            value.coverPosY = reader.readFloat32(); if (count == 13) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (WikiPageView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (WikiPageView | null)[] | null {
        return reader.readArray(reader => WikiPageView.deserializeCore(reader));
    }
}
