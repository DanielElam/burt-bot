import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { VcStreamObject } from "./VcStreamObject.js";

export class VcVideo {
    audioSsrc: number;
    videoSsrc: number;
    rtxSsrc: number;
    streams: (VcStreamObject | null)[] | null;
    userId: string | null;

    constructor() {
        this.audioSsrc = 0;
        this.videoSsrc = 0;
        this.rtxSsrc = 0;
        this.streams = null;
        this.userId = null;

    }

    static serialize(value: VcVideo | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcVideo | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(5);
        writer.writeInt32(value.audioSsrc);
        writer.writeInt32(value.videoSsrc);
        writer.writeInt32(value.rtxSsrc);
        writer.writeArray(value.streams, (writer, x) => VcStreamObject.serializeCore(writer, x));
        writer.writeString(value.userId);

    }

    static serializeArray(value: (VcVideo | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcVideo | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcVideo.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcVideo | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcVideo | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcVideo();
        if (count == 5) {
            value.audioSsrc = reader.readInt32();
            value.videoSsrc = reader.readInt32();
            value.rtxSsrc = reader.readInt32();
            value.streams = reader.readArray(reader => VcStreamObject.deserializeCore(reader));
            value.userId = reader.readString();

        }
        else if (count > 5) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.audioSsrc = reader.readInt32(); if (count == 1) return value;
            value.videoSsrc = reader.readInt32(); if (count == 2) return value;
            value.rtxSsrc = reader.readInt32(); if (count == 3) return value;
            value.streams = reader.readArray(reader => VcStreamObject.deserializeCore(reader)); if (count == 4) return value;
            value.userId = reader.readString(); if (count == 5) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcVideo | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcVideo | null)[] | null {
        return reader.readArray(reader => VcVideo.deserializeCore(reader));
    }
}
