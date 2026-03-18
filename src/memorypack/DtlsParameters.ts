import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { DtlsRole } from "./DtlsRole.js";
import { DtlsFingerprint } from "./DtlsFingerprint.js";

export class DtlsParameters {
    fingerprints: (DtlsFingerprint | null)[] | null;
    role: DtlsRole;

    constructor() {
        this.fingerprints = null;
        this.role = 0;

    }

    static serialize(value: DtlsParameters | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: DtlsParameters | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(2);
        writer.writeArray(value.fingerprints, (writer, x) => DtlsFingerprint.serializeCore(writer, x));
        writer.writeUint8(value.role);

    }

    static serializeArray(value: (DtlsParameters | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (DtlsParameters | null)[] | null): void {
        writer.writeArray(value, (writer, x) => DtlsParameters.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): DtlsParameters | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): DtlsParameters | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new DtlsParameters();
        if (count == 2) {
            value.fingerprints = reader.readArray(reader => DtlsFingerprint.deserializeCore(reader));
            value.role = reader.readUint8();

        }
        else if (count > 2) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.fingerprints = reader.readArray(reader => DtlsFingerprint.deserializeCore(reader)); if (count == 1) return value;
            value.role = reader.readUint8(); if (count == 2) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (DtlsParameters | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (DtlsParameters | null)[] | null {
        return reader.readArray(reader => DtlsParameters.deserializeCore(reader));
    }
}
