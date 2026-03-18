import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VcConsumerScore implements IGatewayEvent {
    consumerId: string | null;
    score: number;
    producerScore: number;
    producerScores: number[] | null;

    constructor() {
        this.consumerId = null;
        this.score = 0;
        this.producerScore = 0;
        this.producerScores = null;

    }

    static serialize(value: VcConsumerScore | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcConsumerScore | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeString(value.consumerId);
        writer.writeUint8(value.score);
        writer.writeUint8(value.producerScore);
        writer.writeArray(value.producerScores, (writer, x) => writer.writeUint8(x));

    }

    static serializeArray(value: (VcConsumerScore | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcConsumerScore | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcConsumerScore.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcConsumerScore | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcConsumerScore | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcConsumerScore();
        if (count == 4) {
            value.consumerId = reader.readString();
            value.score = reader.readUint8();
            value.producerScore = reader.readUint8();
            value.producerScores = reader.readArray(reader => reader.readUint8());

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.consumerId = reader.readString(); if (count == 1) return value;
            value.score = reader.readUint8(); if (count == 2) return value;
            value.producerScore = reader.readUint8(); if (count == 3) return value;
            value.producerScores = reader.readArray(reader => reader.readUint8()); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcConsumerScore | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcConsumerScore | null)[] | null {
        return reader.readArray(reader => VcConsumerScore.deserializeCore(reader));
    }
}
