import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { VcMediaKind } from "./VcMediaKind.js";
import { VcConsumerType } from "./VcConsumerType.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VcCreateConsumerReq {
    participantId: string | null;
    producerId: string | null;
    id: string | null;
    kind: VcMediaKind;
    rtpParametersJson: string | null;
    type: VcConsumerType;
    producerPaused: boolean;

    constructor() {
        this.participantId = null;
        this.producerId = null;
        this.id = null;
        this.kind = 0;
        this.rtpParametersJson = null;
        this.type = 0;
        this.producerPaused = false;

    }

    static serialize(value: VcCreateConsumerReq | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcCreateConsumerReq | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(7);
        writer.writeString(value.participantId);
        writer.writeString(value.producerId);
        writer.writeString(value.id);
        writer.writeInt32(value.kind);
        writer.writeString(value.rtpParametersJson);
        writer.writeUint8(value.type);
        writer.writeBoolean(value.producerPaused);

    }

    static serializeArray(value: (VcCreateConsumerReq | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcCreateConsumerReq | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcCreateConsumerReq.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcCreateConsumerReq | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcCreateConsumerReq | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcCreateConsumerReq();
        if (count == 7) {
            value.participantId = reader.readString();
            value.producerId = reader.readString();
            value.id = reader.readString();
            value.kind = reader.readInt32();
            value.rtpParametersJson = reader.readString();
            value.type = reader.readUint8();
            value.producerPaused = reader.readBoolean();

        }
        else if (count > 7) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.participantId = reader.readString(); if (count == 1) return value;
            value.producerId = reader.readString(); if (count == 2) return value;
            value.id = reader.readString(); if (count == 3) return value;
            value.kind = reader.readInt32(); if (count == 4) return value;
            value.rtpParametersJson = reader.readString(); if (count == 5) return value;
            value.type = reader.readUint8(); if (count == 6) return value;
            value.producerPaused = reader.readBoolean(); if (count == 7) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcCreateConsumerReq | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcCreateConsumerReq | null)[] | null {
        return reader.readArray(reader => VcCreateConsumerReq.deserializeCore(reader));
    }
}
