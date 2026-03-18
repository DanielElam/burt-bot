import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { VoiceState } from "./VoiceState.js";

export class SoundboardSo {
    voiceState: VoiceState | null;

    constructor() {
        this.voiceState = null;

    }

    static serialize(value: SoundboardSo | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: SoundboardSo | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        VoiceState.serializeCore(writer, value.voiceState);

    }

    static serializeArray(value: (SoundboardSo | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (SoundboardSo | null)[] | null): void {
        writer.writeArray(value, (writer, x) => SoundboardSo.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): SoundboardSo | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): SoundboardSo | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new SoundboardSo();
        if (count == 1) {
            value.voiceState = VoiceState.deserializeCore(reader);

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.voiceState = VoiceState.deserializeCore(reader); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (SoundboardSo | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (SoundboardSo | null)[] | null {
        return reader.readArray(reader => SoundboardSo.deserializeCore(reader));
    }
}
