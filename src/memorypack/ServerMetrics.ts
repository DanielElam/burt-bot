import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class ServerMetrics {
    maxMemory: number;
    maxCpu: number;
    maxDisk: number;
    averageMemory: number;

    constructor() {
        this.maxMemory = 0;
        this.maxCpu = 0;
        this.maxDisk = 0;
        this.averageMemory = 0;

    }

    static serialize(value: ServerMetrics | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ServerMetrics | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeInt32(value.maxMemory);
        writer.writeInt32(value.maxCpu);
        writer.writeInt32(value.maxDisk);
        writer.writeInt32(value.averageMemory);

    }

    static serializeArray(value: (ServerMetrics | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ServerMetrics | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ServerMetrics.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ServerMetrics | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ServerMetrics | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ServerMetrics();
        if (count == 4) {
            value.maxMemory = reader.readInt32();
            value.maxCpu = reader.readInt32();
            value.maxDisk = reader.readInt32();
            value.averageMemory = reader.readInt32();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.maxMemory = reader.readInt32(); if (count == 1) return value;
            value.maxCpu = reader.readInt32(); if (count == 2) return value;
            value.maxDisk = reader.readInt32(); if (count == 3) return value;
            value.averageMemory = reader.readInt32(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ServerMetrics | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ServerMetrics | null)[] | null {
        return reader.readArray(reader => ServerMetrics.deserializeCore(reader));
    }
}
