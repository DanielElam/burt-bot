import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class VcIdentifyResp implements IGatewayEvent {
    ip: string | null;
    port: number;
    experiments: (string | null)[] | null;

    constructor() {
        this.ip = null;
        this.port = 0;
        this.experiments = null;

    }

    static serialize(value: VcIdentifyResp | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VcIdentifyResp | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.ip);
        writer.writeInt32(value.port);
        writer.writeArray(value.experiments, (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (VcIdentifyResp | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VcIdentifyResp | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VcIdentifyResp.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VcIdentifyResp | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VcIdentifyResp | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VcIdentifyResp();
        if (count == 3) {
            value.ip = reader.readString();
            value.port = reader.readInt32();
            value.experiments = reader.readArray(reader => reader.readString());

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.ip = reader.readString(); if (count == 1) return value;
            value.port = reader.readInt32(); if (count == 2) return value;
            value.experiments = reader.readArray(reader => reader.readString()); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VcIdentifyResp | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VcIdentifyResp | null)[] | null {
        return reader.readArray(reader => VcIdentifyResp.deserializeCore(reader));
    }
}
