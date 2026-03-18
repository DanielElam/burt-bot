import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class SctpParameters {
    port: number;
    os: number;
    mis: number;
    maxMessageSize: number;

    constructor() {
        this.port = 0;
        this.os = 0;
        this.mis = 0;
        this.maxMessageSize = 0;

    }

    static serialize(value: SctpParameters | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: SctpParameters | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeUint16(value.port);
        writer.writeUint16(value.os);
        writer.writeUint16(value.mis);
        writer.writeUint32(value.maxMessageSize);

    }

    static serializeArray(value: (SctpParameters | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (SctpParameters | null)[] | null): void {
        writer.writeArray(value, (writer, x) => SctpParameters.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): SctpParameters | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): SctpParameters | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new SctpParameters();
        if (count == 4) {
            value.port = reader.readUint16();
            value.os = reader.readUint16();
            value.mis = reader.readUint16();
            value.maxMessageSize = reader.readUint32();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.port = reader.readUint16(); if (count == 1) return value;
            value.os = reader.readUint16(); if (count == 2) return value;
            value.mis = reader.readUint16(); if (count == 3) return value;
            value.maxMessageSize = reader.readUint32(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (SctpParameters | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (SctpParameters | null)[] | null {
        return reader.readArray(reader => SctpParameters.deserializeCore(reader));
    }
}
