import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { FingerprintAlgorithm } from "./FingerprintAlgorithm.js";

export class DtlsFingerprint {
    algorithm: FingerprintAlgorithm;
    value: string | null;

    constructor() {
        this.algorithm = 0;
        this.value = null;

    }

    static serialize(value: DtlsFingerprint | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: DtlsFingerprint | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeUint8(value.algorithm);
        writer.writeString(value.value);

    }

    static serializeArray(value: (DtlsFingerprint | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (DtlsFingerprint | null)[] | null): void {
        writer.writeArray(value, (writer, x) => DtlsFingerprint.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): DtlsFingerprint | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): DtlsFingerprint | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new DtlsFingerprint();
        if (count == 2) {
            value.algorithm = reader.readUint8();
            value.value = reader.readString();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.algorithm = reader.readUint8(); if (count == 1) return value;
            value.value = reader.readString(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (DtlsFingerprint | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (DtlsFingerprint | null)[] | null {
        return reader.readArray(reader => DtlsFingerprint.deserializeCore(reader));
    }
}
