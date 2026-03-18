import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class WalletUpdate implements IGatewayEvent {
    primo: bigint;
    tix: bigint;
    dew: bigint;
    pollen: bigint;

    constructor() {
        this.primo = 0n;
        this.tix = 0n;
        this.dew = 0n;
        this.pollen = 0n;

    }

    static serialize(value: WalletUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: WalletUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        writer.writeInt64(value.primo);
        writer.writeInt64(value.tix);
        writer.writeInt64(value.dew);
        writer.writeInt64(value.pollen);

    }

    static serializeArray(value: (WalletUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (WalletUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => WalletUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): WalletUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): WalletUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new WalletUpdate();
        if (count == 4) {
            value.primo = reader.readInt64();
            value.tix = reader.readInt64();
            value.dew = reader.readInt64();
            value.pollen = reader.readInt64();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.primo = reader.readInt64(); if (count == 1) return value;
            value.tix = reader.readInt64(); if (count == 2) return value;
            value.dew = reader.readInt64(); if (count == 3) return value;
            value.pollen = reader.readInt64(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (WalletUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (WalletUpdate | null)[] | null {
        return reader.readArray(reader => WalletUpdate.deserializeCore(reader));
    }
}
