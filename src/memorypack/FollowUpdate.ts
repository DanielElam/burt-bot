import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class FollowUpdate {
    userId: string | null;
    shouldNotify: boolean;
    followYou: boolean;
    followMe: boolean;

    constructor() {
        this.userId = null;
        this.shouldNotify = false;
        this.followYou = false;
        this.followMe = false;

    }

    static serialize(value: FollowUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: FollowUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.userId);
        writer.writeBoolean(value.shouldNotify);
        writer.writeBoolean(value.followYou);
        writer.writeBoolean(value.followMe);

    }

    static serializeArray(value: (FollowUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (FollowUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => FollowUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): FollowUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): FollowUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new FollowUpdate();
        if (count == 4) {
            value.userId = reader.readString();
            value.shouldNotify = reader.readBoolean();
            value.followYou = reader.readBoolean();
            value.followMe = reader.readBoolean();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.userId = reader.readString(); if (count == 1) return value;
            value.shouldNotify = reader.readBoolean(); if (count == 2) return value;
            value.followYou = reader.readBoolean(); if (count == 3) return value;
            value.followMe = reader.readBoolean(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (FollowUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (FollowUpdate | null)[] | null {
        return reader.readArray(reader => FollowUpdate.deserializeCore(reader));
    }
}
