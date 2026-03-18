import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class VcScore {
    encodingIdx: number;
    ssrc: number;
    rid: string | null;
    score: number;

    constructor() {
        this.encodingIdx = 0;
        this.ssrc = 0;
        this.rid = null;
        this.score = 0;

    }

    static serialize(value: VcScore | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcScore | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeUint32(value.encodingIdx);
        writer.writeUint32(value.ssrc);
        writer.writeString(value.rid);
        writer.writeUint8(value.score);

    }

    static serializeArray(value: (VcScore | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcScore | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcScore.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcScore | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcScore | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcScore();
        if (count == 4) {
            value.encodingIdx = reader.readUint32();
            value.ssrc = reader.readUint32();
            value.rid = reader.readString();
            value.score = reader.readUint8();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.encodingIdx = reader.readUint32(); if (count == 1) return value;
            value.ssrc = reader.readUint32(); if (count == 2) return value;
            value.rid = reader.readString(); if (count == 3) return value;
            value.score = reader.readUint8(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcScore | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcScore | null)[] | null {
        return reader.readArray(reader => VcScore.deserializeCore(reader));
    }
}
