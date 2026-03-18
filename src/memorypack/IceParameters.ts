import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

export class IceParameters {
    usernameFragment: string | null;
    password: string | null;
    iceLite: boolean;

    constructor() {
        this.usernameFragment = null;
        this.password = null;
        this.iceLite = false;

    }

    static serialize(value: IceParameters | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: IceParameters | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(3);
        writer.writeString(value.usernameFragment);
        writer.writeString(value.password);
        writer.writeBoolean(value.iceLite);

    }

    static serializeArray(value: (IceParameters | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (IceParameters | null)[] | null): void {
        writer.writeArray(value, (writer, x) => IceParameters.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): IceParameters | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): IceParameters | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new IceParameters();
        if (count == 3) {
            value.usernameFragment = reader.readString();
            value.password = reader.readString();
            value.iceLite = reader.readBoolean();

        }
        else if (count > 3) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.usernameFragment = reader.readString(); if (count == 1) return value;
            value.password = reader.readString(); if (count == 2) return value;
            value.iceLite = reader.readBoolean(); if (count == 3) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (IceParameters | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (IceParameters | null)[] | null {
        return reader.readArray(reader => IceParameters.deserializeCore(reader));
    }
}
