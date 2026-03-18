import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { MessageComponentType } from "./MessageComponentType.js";

import { ActionRowMessageComponent } from "./ActionRowMessageComponent.js"; 
import { ButtonMessageComponent } from "./ButtonMessageComponent.js"; 
import { StringSelectMessageComponent } from "./StringSelectMessageComponent.js"; 
import { TextInputMessageComponent } from "./TextInputMessageComponent.js"; 
import { UserSelectMessageComponent } from "./UserSelectMessageComponent.js"; 
import { RoleSelectMessageComponent } from "./RoleSelectMessageComponent.js"; 
import { MentionableSelectMessageComponent } from "./MentionableSelectMessageComponent.js"; 
import { ChannelSelectMessageComponent } from "./ChannelSelectMessageComponent.js"; 
import { SeparatorMessageComponent } from "./SeparatorMessageComponent.js"; 
import { SectionMessageComponent } from "./SectionMessageComponent.js"; 
import { TextDisplayMessageComponent } from "./TextDisplayMessageComponent.js"; 
import { ThumbnailMessageComponent } from "./ThumbnailMessageComponent.js"; 
import { MediaGalleryMessageComponent } from "./MediaGalleryMessageComponent.js"; 
import { FileMessageComponent } from "./FileMessageComponent.js"; 
import { ContainerMessageComponent } from "./ContainerMessageComponent.js"; 

export abstract class IMessageComponent {
    static serialize(value: IMessageComponent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: IMessageComponent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }
        else if (value instanceof ActionRowMessageComponent) {
            writer.writeUnionHeader(0);
            ActionRowMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ButtonMessageComponent) {
            writer.writeUnionHeader(1);
            ButtonMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof StringSelectMessageComponent) {
            writer.writeUnionHeader(2);
            StringSelectMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof TextInputMessageComponent) {
            writer.writeUnionHeader(3);
            TextInputMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UserSelectMessageComponent) {
            writer.writeUnionHeader(4);
            UserSelectMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof RoleSelectMessageComponent) {
            writer.writeUnionHeader(5);
            RoleSelectMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MentionableSelectMessageComponent) {
            writer.writeUnionHeader(6);
            MentionableSelectMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ChannelSelectMessageComponent) {
            writer.writeUnionHeader(7);
            ChannelSelectMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof SeparatorMessageComponent) {
            writer.writeUnionHeader(8);
            SeparatorMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof SectionMessageComponent) {
            writer.writeUnionHeader(9);
            SectionMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof TextDisplayMessageComponent) {
            writer.writeUnionHeader(10);
            TextDisplayMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ThumbnailMessageComponent) {
            writer.writeUnionHeader(11);
            ThumbnailMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MediaGalleryMessageComponent) {
            writer.writeUnionHeader(12);
            MediaGalleryMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof FileMessageComponent) {
            writer.writeUnionHeader(13);
            FileMessageComponent.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ContainerMessageComponent) {
            writer.writeUnionHeader(14);
            ContainerMessageComponent.serializeCore(writer, value);
            return;
        }

        else {
            throw new Error("Concrete type is not in MemoryPackUnion");
        }
    }

    static serializeArray(value: IMessageComponent[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: IMessageComponent[] | null): void {
        writer.writeArray(value, (writer, x) => IMessageComponent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): IMessageComponent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): IMessageComponent | null {
        const [ok, tag] = reader.tryReadUnionHeader();
        if (!ok) {
            return null;
        }

        switch (tag) {
            case 0:
                return ActionRowMessageComponent.deserializeCore(reader);
            case 1:
                return ButtonMessageComponent.deserializeCore(reader);
            case 2:
                return StringSelectMessageComponent.deserializeCore(reader);
            case 3:
                return TextInputMessageComponent.deserializeCore(reader);
            case 4:
                return UserSelectMessageComponent.deserializeCore(reader);
            case 5:
                return RoleSelectMessageComponent.deserializeCore(reader);
            case 6:
                return MentionableSelectMessageComponent.deserializeCore(reader);
            case 7:
                return ChannelSelectMessageComponent.deserializeCore(reader);
            case 8:
                return SeparatorMessageComponent.deserializeCore(reader);
            case 9:
                return SectionMessageComponent.deserializeCore(reader);
            case 10:
                return TextDisplayMessageComponent.deserializeCore(reader);
            case 11:
                return ThumbnailMessageComponent.deserializeCore(reader);
            case 12:
                return MediaGalleryMessageComponent.deserializeCore(reader);
            case 13:
                return FileMessageComponent.deserializeCore(reader);
            case 14:
                return ContainerMessageComponent.deserializeCore(reader);

            default:
                throw new Error("Tag is not found in this MemoryPackUnion");
        }
    }

    static deserializeArray(buffer: ArrayBuffer): (IMessageComponent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (IMessageComponent | null)[] | null {
        return reader.readArray(reader => IMessageComponent.deserializeCore(reader));
    }
}
