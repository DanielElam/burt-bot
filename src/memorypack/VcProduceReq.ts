import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { VcMediaKind } from "./VcMediaKind.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VcProduceReq {
    transportId: string | null;
    kind: VcMediaKind;
    rtpParametersJson: string | null;

    constructor() {
        this.transportId = null;
        this.kind = 0;
        this.rtpParametersJson = null;

    }

    static serialize(value: VcProduceReq | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcProduceReq | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.transportId);
        writer.writeInt32(value.kind);
        writer.writeString(value.rtpParametersJson);

    }

    static serializeArray(value: (VcProduceReq | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcProduceReq | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcProduceReq.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcProduceReq | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcProduceReq | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcProduceReq();
        if (count == 3) {
            value.transportId = reader.readString();
            value.kind = reader.readInt32();
            value.rtpParametersJson = reader.readString();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.transportId = reader.readString(); if (count == 1) return value;
            value.kind = reader.readInt32(); if (count == 2) return value;
            value.rtpParametersJson = reader.readString(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcProduceReq | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcProduceReq | null)[] | null {
        return reader.readArray(reader => VcProduceReq.deserializeCore(reader));
    }
}
