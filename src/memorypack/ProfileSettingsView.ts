import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ProfileSettingsView {
    mbtiType: string | null;
    displayMbtiTypeOnProfile: boolean;

    constructor() {
        this.mbtiType = null;
        this.displayMbtiTypeOnProfile = false;

    }

    static serialize(value: ProfileSettingsView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ProfileSettingsView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.mbtiType);
        writer.writeBoolean(value.displayMbtiTypeOnProfile);

    }

    static serializeArray(value: (ProfileSettingsView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ProfileSettingsView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ProfileSettingsView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ProfileSettingsView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ProfileSettingsView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ProfileSettingsView();
        if (count == 2) {
            value.mbtiType = reader.readString();
            value.displayMbtiTypeOnProfile = reader.readBoolean();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.mbtiType = reader.readString(); if (count == 1) return value;
            value.displayMbtiTypeOnProfile = reader.readBoolean(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ProfileSettingsView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ProfileSettingsView | null)[] | null {
        return reader.readArray(reader => ProfileSettingsView.deserializeCore(reader));
    }
}
