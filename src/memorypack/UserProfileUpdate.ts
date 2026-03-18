import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { ProfileView } from "./ProfileView.js";

export class UserProfileUpdate implements IGatewayEvent {
    userId: string | null;
    mainProfile: ProfileView | null;

    constructor() {
        this.userId = null;
        this.mainProfile = null;

    }

    static serialize(value: UserProfileUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UserProfileUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeString(value.userId);
        ProfileView.serializeCore(writer, value.mainProfile);

    }

    static serializeArray(value: (UserProfileUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UserProfileUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UserProfileUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UserProfileUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UserProfileUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UserProfileUpdate();
        if (count == 2) {
            value.userId = reader.readString();
            value.mainProfile = ProfileView.deserializeCore(reader);

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.userId = reader.readString(); if (count == 1) return value;
            value.mainProfile = ProfileView.deserializeCore(reader); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UserProfileUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UserProfileUpdate | null)[] | null {
        return reader.readArray(reader => UserProfileUpdate.deserializeCore(reader));
    }
}
